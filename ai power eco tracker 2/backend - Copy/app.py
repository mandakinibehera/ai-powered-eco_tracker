from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager, jwt_required, create_access_token, get_jwt_identity
from flask_cors import CORS
from flask_bcrypt import Bcrypt
from datetime import datetime, timedelta
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'your-secret-key-here')
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL', 'sqlite:///ecotrack.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY', 'jwt-secret-string')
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
    
    habits = db.relationship('Habit', backref='user', lazy=True, cascade='all, delete-orphan')
    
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

# Import routes after models are defined
from routes.auth import create_auth_routes
from routes.habits import create_habit_routes
from routes.dashboard import create_dashboard_routes
from routes.progress import create_progress_routes
from routes.education import create_education_routes
from routes.ai import create_ai_routes

# Create and register route functions
create_auth_routes(app, db, bcrypt, create_access_token, User)
create_habit_routes(app, db, jwt_required, get_jwt_identity, User, Habit)
create_dashboard_routes(app, db, jwt_required, get_jwt_identity, User, Habit, datetime, timedelta)
create_progress_routes(app, db, jwt_required, get_jwt_identity, Habit, datetime, timedelta)
create_education_routes(app)
create_ai_routes(app, jwt_required, get_jwt_identity, Habit, datetime, timedelta)

@app.route('/api/user/profile')
@jwt_required()
def get_user_profile():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if user:
        return jsonify(user.to_dict())
    return jsonify({'message': 'User not found'}), 404

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True, port=5000)