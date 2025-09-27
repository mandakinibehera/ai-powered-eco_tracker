from flask import jsonify

def create_progress_routes(app, db, jwt_required, get_jwt_identity, Habit, datetime, timedelta):
    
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
        
        # Get daily footprint data
        habits = Habit.query.filter(
            Habit.user_id == user_id,
            Habit.date_logged >= start_date
        ).all()
        
        # Group by date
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
        
        # Create chart data
        chart_data = []
        for date_str, footprint in sorted(daily_data.items()):
            chart_data.append({
                'date': date_str,
                'footprint': footprint
            })
        
        # Calculate reduction percentage (simplified)
        if len(chart_data) >= 2:
            first_week = sum(d['footprint'] for d in chart_data[:7]) / 7 if len(chart_data) >= 7 else chart_data[0]['footprint']
            last_week = sum(d['footprint'] for d in chart_data[-7:]) / 7 if len(chart_data) >= 7 else chart_data[-1]['footprint']
            reduction = ((first_week - last_week) / first_week * 100) if first_week > 0 else 0
        else:
            reduction = 0
        
        # Mock achievements
        achievements = [
            {
                'title': 'First Steps',
                'description': 'Logged your first habit'
            },
            {
                'title': 'Week Warrior',
                'description': 'Tracked habits for 7 days'
            }
        ]
        
        return jsonify({
            'chartData': chart_data,
            'categoryBreakdown': category_totals,
            'achievements': achievements,
            'totalReduction': max(0, reduction)
        })