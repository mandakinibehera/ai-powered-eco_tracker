from flask import request, jsonify

def create_habit_routes(app, db, jwt_required, get_jwt_identity, User, Habit):
    
    # Carbon footprint factors
    FOOTPRINT_FACTORS = {
        'transport': {
            'car': 0.21,
            'bus': 0.089,
            'bike': 0
        },
        'food': {
            'meat': 3.3,
            'vegetarian': 1.7,
            'vegan': 1.0
        },
        'energy': {
            'electricity': 0.5
        },
        'shopping': {
            'clothes': 10,
            'electronics': 50
        }
    }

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
            try:
                value = float(value)   # convert to number
            except:
                continue

            factor = FOOTPRINT_FACTORS[category].get(item)
            if factor is None:
                continue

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
        habits = Habit.query.filter_by(user_id=user_id)\
                            .order_by(Habit.created_at.desc())\
                            .limit(5).all()
        
        return jsonify([habit.to_dict() for habit in habits])
