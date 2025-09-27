from flask import jsonify
import random

def create_ai_routes(app, jwt_required, get_jwt_identity, Habit, datetime, timedelta):
    
    AI_SUGGESTIONS = [
        "Try taking public transport twice this week to reduce your carbon footprint by 30%!",
        "Consider having one meat-free day per week - it can save 1,900 pounds of CO₂ annually.",
        "Switch to LED bulbs in your most-used rooms to cut energy consumption by 75%.",
        "Unplug electronics when not in use - they consume 10% of home energy in standby mode.",
        "Walk or bike for trips under 2 miles instead of driving to reduce emissions."
    ]

    @app.route('/api/ai/suggestion', methods=['GET'])
    @jwt_required()
    def get_ai_suggestion():
        user_id = get_jwt_identity()
        
        # Get user's recent habits to provide personalized suggestions
        recent_habits = Habit.query.filter_by(user_id=user_id)\
                                  .order_by(Habit.created_at.desc())\
                                  .limit(10).all()
        
        if recent_habits:
            categories = [habit.category for habit in recent_habits]
            most_common_category = max(set(categories), key=categories.count)
            
            category_suggestions = {
                'transport': [
                    "Try carpooling or using public transport to reduce your transportation footprint.",
                    "Consider biking for short trips - it's zero emissions and great exercise!"
                ],
                'food': [
                    "Try 'Meatless Monday' - reducing meat consumption once a week makes a big impact.",
                    "Buy local, seasonal produce to reduce transportation emissions."
                ],
                'energy': [
                    "Switch to LED bulbs and unplug devices when not in use.",
                    "Adjust your thermostat by 2°F to save energy without sacrificing comfort."
                ],
                'shopping': [
                    "Buy quality items that last longer instead of frequent cheap purchases.",
                    "Consider buying second-hand or refurbished electronics."
                ]
            }
            
            if most_common_category in category_suggestions:
                suggestion = random.choice(category_suggestions[most_common_category])
            else:
                suggestion = random.choice(AI_SUGGESTIONS)
        else:
            suggestion = "Start logging your daily habits to get personalized eco-friendly suggestions!"
        
        return jsonify({'suggestion': suggestion})