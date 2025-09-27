from flask import jsonify
import random

def create_education_routes(app):
    
    TIPS = [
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
        },
        {
            'id': 3,
            'title': 'Reduce Meat Consumption',
            'description': 'Eating one less meat meal per week can save 1,900 pounds of CO₂ equivalent per year.',
            'category': 'food',
            'impact': 'Medium',
            'icon': 'Leaf'
        },
        {
            'id': 4,
            'title': 'Recycle Properly',
            'description': 'Proper recycling can reduce waste by 30% and save energy equivalent to powering 18 million homes.',
            'category': 'waste',
            'impact': 'Medium',
            'icon': 'Recycle'
        }
    ]

    ARTICLES = [
        {
            'id': 1,
            'title': '10 Simple Ways to Reduce Your Carbon Footprint',
            'summary': 'Practical tips for everyday sustainable living that anyone can implement.',
            'readTime': '5 min read',
            'category': 'lifestyle'
        },
        {
            'id': 2,
            'title': 'The Science Behind Climate Change',
            'summary': 'Understanding the greenhouse effect and how human activities contribute to global warming.',
            'readTime': '8 min read',
            'category': 'science'
        },
        {
            'id': 3,
            'title': 'Sustainable Fashion: A Beginner\'s Guide',
            'summary': 'How to build an eco-friendly wardrobe without breaking the bank.',
            'readTime': '6 min read',
            'category': 'fashion'
        }
    ]

    ECO_FACTS = [
        "A single tree can absorb 48 pounds of CO₂ per year!",
        "Recycling one aluminum can saves enough energy to power a TV for 3 hours.",
        "LED bulbs use 75% less energy than traditional incandescent bulbs.",
        "A vegetarian diet can reduce your carbon footprint by up to 73%.",
        "Transportation accounts for about 29% of greenhouse gas emissions in the US."
    ]

    @app.route('/api/education/tips', methods=['GET'])
    def get_tips():
        return jsonify(TIPS)

    @app.route('/api/education/articles', methods=['GET'])
    def get_articles():
        return jsonify(ARTICLES)

    @app.route('/api/education/daily-fact', methods=['GET'])
    def get_daily_fact():
        fact = random.choice(ECO_FACTS)
        return jsonify({'fact': fact})