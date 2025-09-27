from flask import request, jsonify
from flask_bcrypt import check_password_hash, generate_password_hash

def create_auth_routes(app, db, bcrypt, create_access_token, User):
    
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