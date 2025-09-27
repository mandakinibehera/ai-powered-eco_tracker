from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()
from datetime import datetime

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