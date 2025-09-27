from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager, jwt_required, create_access_token, get_jwt_identity
from flask_cors import CORS
from flask_bcrypt import Bcrypt, generate_password_hash, check_password_hash
from datetime import datetime, timedelta
import os
import random

app = Flask(__name__)
app.config['SECRET_KEY'] = 'your-secret-key-here'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///ecotrack.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JWT_SECRET_KEY'] = 'jwt-secret-string'
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(days=7)

db = SQLAlchemy(app)
jwt = JWTManager(app)
bcrypt = Bcrypt(app)
CORS(app)

# Models
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(128), nullable=False)
    points = db.Column(db.Integer, default=0)
    streak = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'email': self.email,
            'points': self.points,
            'streak': self.streak,
            'created_at': self.created_at.isoformat()
        }

class Habit(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    category = db.Column(db.String(50), nullable=False)
    description = db.Column(db.String(200), nullable=False)
    footprint = db.Column(db.Float, nullable=False)
    points_earned = db.Column(db.Integer, default=0)
    date_logged = db.Column(db.Date, default=datetime.utcnow().date)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'category': self.category,
            'description': self.description,
            'footprint': self.footprint,
            'points_earned': self.points_earned,
            'date_logged': self.date_logged.isoformat(),
            'created_at': self.created_at.isoformat()
        }

# Carbon footprint factors
FOOTPRINT_FACTORS = {
    'transport': {'car': 0.21, 'bus': 0.089, 'bike': 0},
    'food': {'meat': 3.3, 'vegetarian': 1.7, 'vegan': 1.0},
    'energy': {'electricity': 0.5},
    'shopping': {'clothes': 10, 'electronics': 50}
}

# Auth Routes
@app.route('/api/auth/register', methods=['POST'])
def register():
    data = request.get_json()
    
    if User.query.filter_by(email=data['email']).first():
        return jsonify({'message': 'Email already registered'}), 400
    
    password_hash = generate_password_hash(data['password']).decode('utf-8')
    
    user = User(
        name=data['name'],
        email=data['email'],
        password_hash=password_hash
    )
    
    db.session.add(user)
    db.session.commit()
    
    access_token = create_access_token(identity=user.id)
    
    return jsonify({
        'token': access_token,
        'user': user.to_dict()
    }), 201

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json()
    user = User.query.filter_by(email=data['email']).first()
    
    if user and check_password_hash(user.password_hash, data['password']):
        access_token = create_access_token(identity=user.id)
        return jsonify({
            'token': access_token,
            'user': user.to_dict()
        })
    
    return jsonify({'message': 'Invalid credentials'}), 401

@app.route('/api/user/profile')
@jwt_required()
def get_user_profile():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if user:
        return jsonify(user.to_dict())
    return jsonify({'message': 'User not found'}), 404

# Habit Routes
@app.route('/api/habits/log', methods=['POST'])
@jwt_required()
def log_habit():
    user_id = get_jwt_identity()
    data = request.get_json()
    
    category = data.get('category')
    habit_data = data.get('data', {})
    
    if not category or category not in FOOTPRINT_FACTORS:
        return jsonify({'message': 'Invalid category'}), 400
    
    total_footprint = 0
    descriptions = []
    
    for item, value in habit_data.items():
        if value > 0:
            factor = FOOTPRINT_FACTORS[category].get(item, 0)
            footprint = value * factor
            total_footprint += footprint
            descriptions.append(f"{item}: {value}")
    
    if total_footprint > 0:
        habit = Habit(
            user_id=user_id,
            category=category,
            description=", ".join(descriptions),
            footprint=total_footprint,
            points_earned=10
        )
        
        db.session.add(habit)
        
        user = User.query.get(user_id)
        user.points += 10
        
        db.session.commit()
        
        return jsonify({
            'message': 'Habit logged successfully',
            'footprint': total_footprint,
            'points_earned': 10
        }), 201
    
    return jsonify({'message': 'No valid data provided'}), 400

@app.route('/api/habits/recent', methods=['GET'])
@jwt_required()
def get_recent_habits():
    user_id = get_jwt_identity()
    habits = Habit.query.filter_by(user_id=user_id).order_by(Habit.created_at.desc()).limit(5).all()
    return jsonify([habit.to_dict() for habit in habits])

# Dashboard Routes
@app.route('/api/dashboard/stats', methods=['GET'])
@jwt_required()
def get_dashboard_stats():
    user_id = get_jwt_identity()
    today = datetime.utcnow().date()
    week_ago = today - timedelta(days=7)
    
    today_habits = Habit.query.filter_by(user_id=user_id, date_logged=today).all()
    today_footprint = sum(habit.footprint for habit in today_habits)
    
    weekly_habits = Habit.query.filter(
        Habit.user_id == user_id,
        Habit.date_logged >= week_ago
    ).all()
    
    weekly_footprint = sum(habit.footprint for habit in weekly_habits)
    weekly_average = weekly_footprint / 7 if weekly_habits else 0
    
    user = User.query.get(user_id)
    
    streak = 0
    current_date = today
    while True:
        day_habits = Habit.query.filter_by(user_id=user_id, date_logged=current_date).first()
        if day_habits:
            streak += 1
            current_date -= timedelta(days=1)
        else:
            break
    
    return jsonify({
        'todayFootprint': today_footprint,
        'weeklyAverage': weekly_average,
        'totalPoints': user.points,
        'streak': streak
    })

# Progress Routes
@app.route('/api/progress/<timeframe>', methods=['GET'])
@jwt_required()
def get_progress_data(timeframe):
    user_id = get_jwt_identity()
    today = datetime.utcnow().date()
    
    if timeframe == 'week':
        start_date = today - timedelta(days=7)
    elif timeframe == 'month':
        start_date = today - timedelta(days=30)
    elif timeframe == 'year':
        start_date = today - timedelta(days=365)
    else:
        start_date = today - timedelta(days=7)
    
    habits = Habit.query.filter(
        Habit.user_id == user_id,
        Habit.date_logged >= start_date
    ).all()
    
    daily_data = {}
    category_totals = {}
    
    for habit in habits:
        date_str = habit.date_logged.isoformat()
        if date_str not in daily_data:
            daily_data[date_str] = 0
        daily_data[date_str] += habit.footprint
        
        if habit.category not in category_totals:
            category_totals[habit.category] = 0
        category_totals[habit.category] += habit.footprint
    
    chart_data = []
    for date_str, footprint in sorted(daily_data.items()):
        chart_data.append({'date': date_str, 'footprint': footprint})
    
    if len(chart_data) >= 2:
        first_week = sum(d['footprint'] for d in chart_data[:7]) / 7 if len(chart_data) >= 7 else chart_data[0]['footprint']
        last_week = sum(d['footprint'] for d in chart_data[-7:]) / 7 if len(chart_data) >= 7 else chart_data[-1]['footprint']
        reduction = ((first_week - last_week) / first_week * 100) if first_week > 0 else 0
    else:
        reduction = 0
    
    achievements = [
        {'title': 'First Steps', 'description': 'Logged your first habit'},
        {'title': 'Week Warrior', 'description': 'Tracked habits for 7 days'}
    ]
    
    return jsonify({
        'chartData': chart_data,
        'categoryBreakdown': category_totals,
        'achievements': achievements,
        'totalReduction': max(0, reduction)
    })

# AI Routes
@app.route('/api/ai/suggestion', methods=['GET'])
@jwt_required()
def get_ai_suggestion():
    suggestions = [
        "Try taking public transport twice this week to reduce your carbon footprint by 30%!",
        "Consider having one meat-free day per week - it can save 1,900 pounds of CO₂ annually.",
        "Switch to LED bulbs in your most-used rooms to cut energy consumption by 75%.",
        "Unplug electronics when not in use - they consume 10% of home energy in standby mode.",
        "Walk or bike for trips under 2 miles instead of driving to reduce emissions."
    ]
    return jsonify({'suggestion': random.choice(suggestions)})

# Education Routes
@app.route('/api/education/tips', methods=['GET'])
def get_tips():
    tips = [
        {
            'id': 1,
            'title': 'Switch to LED Bulbs',
            'description': 'LED bulbs use 75% less energy and last 25 times longer than incandescent bulbs.',
            'category': 'energy',
            'impact': 'High',
            'icon': 'Zap'
        },
        {
            'id': 2,
            'title': 'Use Public Transportation',
            'description': 'Taking public transport can reduce your carbon footprint by up to 45% compared to driving alone.',
            'category': 'transport',
            'impact': 'High',
            'icon': 'Leaf'
        }
    ]
    return jsonify(tips)

@app.route('/api/education/articles', methods=['GET'])
def get_articles():
    articles = [
        {
            'id': 1,
            'title': '10 Simple Ways to Reduce Your Carbon Footprint',
            'summary': 'Practical tips for everyday sustainable living that anyone can implement.',
            'readTime': '5 min read',
            'category': 'lifestyle'
        }
    ]
    return jsonify(articles)

@app.route('/api/education/daily-fact', methods=['GET'])
def get_daily_fact():
    facts = [
        "A single tree can absorb 48 pounds of CO₂ per year!",
        "Recycling one aluminum can saves enough energy to power a TV for 3 hours.",
        "LED bulbs use 75% less energy than traditional incandescent bulbs."
    ]
    return jsonify({'fact': random.choice(facts)})

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
        print("Database tables created successfully!")
        print("Server starting on http://localhost:5000")
    app.run(debug=True, port=5000, host='0.0.0.0')