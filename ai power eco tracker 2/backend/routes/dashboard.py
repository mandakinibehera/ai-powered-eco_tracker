from flask import jsonify

def create_dashboard_routes(app, db, jwt_required, get_jwt_identity, User, Habit, datetime, timedelta):
    
    @app.route('/api/dashboard/stats', methods=['GET'])
    @jwt_required()
    def get_dashboard_stats():
        user_id = get_jwt_identity()
        today = datetime.utcnow().date()
        week_ago = today - timedelta(days=7)
        
        # Today's footprint
        today_habits = Habit.query.filter_by(user_id=user_id, date_logged=today).all()
        today_footprint = sum(habit.footprint for habit in today_habits)
        
        # Weekly average
        weekly_habits = Habit.query.filter(
            Habit.user_id == user_id,
            Habit.date_logged >= week_ago
        ).all()
        
        weekly_footprint = sum(habit.footprint for habit in weekly_habits)
        weekly_average = weekly_footprint / 7 if weekly_habits else 0
        
        # User points and streak
        user = User.query.get(user_id)
        
        # Calculate streak (simplified)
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