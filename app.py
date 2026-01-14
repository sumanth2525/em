from flask import Flask, request, jsonify, render_template
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from datetime import datetime
import os

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///public_data.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SECRET_KEY'] = 'your-secret-key-here'

db = SQLAlchemy(app)
CORS(app)

# Database Models
class Profile(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    entity_id = db.Column(db.String(50), unique=True, nullable=False)
    first_name = db.Column(db.String(100), nullable=False)
    last_name = db.Column(db.String(100), nullable=False)
    alias = db.Column(db.String(100))
    phone_number = db.Column(db.String(20))
    full_address = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    relationships = db.relationship('Relationship', backref='profile', lazy=True, cascade='all, delete-orphan')
    date_of_birth = db.relationship('DateOfBirth', backref='profile', lazy=True, uselist=False, cascade='all, delete-orphan')
    country_associations = db.relationship('CountryAssociation', backref='profile', lazy=True, cascade='all, delete-orphan')
    source_items = db.relationship('SourceItem', backref='profile', lazy=True, cascade='all, delete-orphan')

class Relationship(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    profile_id = db.Column(db.Integer, db.ForeignKey('profile.id'), nullable=False)
    related_entity_id = db.Column(db.String(50), nullable=False)
    relation_type = db.Column(db.String(50), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class DateOfBirth(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    profile_id = db.Column(db.Integer, db.ForeignKey('profile.id'), nullable=False)
    day = db.Column(db.Integer, nullable=False)
    month = db.Column(db.Integer, nullable=False)
    year = db.Column(db.Integer, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class CountryAssociation(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    profile_id = db.Column(db.Integer, db.ForeignKey('profile.id'), nullable=False)
    country = db.Column(db.String(100), nullable=False)
    association_type = db.Column(db.String(50), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class SourceItem(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    profile_id = db.Column(db.Integer, db.ForeignKey('profile.id'), nullable=False)
    url = db.Column(db.String(500), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

# Routes
@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/profiles', methods=['GET'])
def get_profiles():
    """Get all profiles"""
    try:
        profiles = Profile.query.all()
        profiles_data = []
        for profile in profiles:
            profile_data = {
                'id': profile.id,
                'entity_id': profile.entity_id,
                'first_name': profile.first_name,
                'last_name': profile.last_name,
                'alias': profile.alias,
                'phone_number': profile.phone_number,
                'full_address': profile.full_address,
                'created_at': profile.created_at.isoformat(),
                'updated_at': profile.updated_at.isoformat()
            }
            profiles_data.append(profile_data)
        return jsonify({'success': True, 'profiles': profiles_data})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/profiles/<entity_id>', methods=['GET'])
def get_profile(entity_id):
    """Get profile by entity ID"""
    try:
        profile = Profile.query.filter_by(entity_id=entity_id).first()
        if not profile:
            return jsonify({'success': False, 'error': 'Profile not found'}), 404
        
        profile_data = {
            'id': profile.id,
            'entity_id': profile.entity_id,
            'first_name': profile.first_name,
            'last_name': profile.last_name,
            'alias': profile.alias,
            'phone_number': profile.phone_number,
            'full_address': profile.full_address,
            'relationships': [{
                'id': rel.id,
                'related_entity_id': rel.related_entity_id,
                'relation_type': rel.relation_type
            } for rel in profile.relationships],
            'date_of_birth': {
                'day': profile.date_of_birth.day,
                'month': profile.date_of_birth.month,
                'year': profile.date_of_birth.year
            } if profile.date_of_birth else None,
            'country_associations': [{
                'id': ca.id,
                'country': ca.country,
                'association_type': ca.association_type
            } for ca in profile.country_associations],
            'source_items': [{
                'id': si.id,
                'url': si.url
            } for si in profile.source_items],
            'created_at': profile.created_at.isoformat(),
            'updated_at': profile.updated_at.isoformat()
        }
        return jsonify({'success': True, 'profile': profile_data})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/profiles', methods=['POST'])
def create_profile():
    """Create a new profile"""
    try:
        data = request.get_json()
        
        # Check if profile already exists
        existing_profile = Profile.query.filter_by(entity_id=data['entity_id']).first()
        if existing_profile:
            return jsonify({'success': False, 'error': 'Profile with this Entity ID already exists'}), 400
        
        # Create new profile
        profile = Profile(
            entity_id=data['entity_id'],
            first_name=data['first_name'],
            last_name=data['last_name'],
            alias=data.get('alias'),
            phone_number=data.get('phone_number'),
            full_address=data.get('full_address')
        )
        
        db.session.add(profile)
        db.session.commit()
        
        return jsonify({
            'success': True, 
            'message': 'Profile created successfully',
            'profile_id': profile.id
        }), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/profiles/<entity_id>', methods=['PUT'])
def update_profile(entity_id):
    """Update an existing profile"""
    try:
        profile = Profile.query.filter_by(entity_id=entity_id).first()
        if not profile:
            return jsonify({'success': False, 'error': 'Profile not found'}), 404
        
        data = request.get_json()
        
        # Update basic fields
        if 'first_name' in data:
            profile.first_name = data['first_name']
        if 'last_name' in data:
            profile.last_name = data['last_name']
        if 'alias' in data:
            profile.alias = data['alias']
        if 'phone_number' in data:
            profile.phone_number = data['phone_number']
        if 'full_address' in data:
            profile.full_address = data['full_address']
        
        profile.updated_at = datetime.utcnow()
        db.session.commit()
        
        return jsonify({'success': True, 'message': 'Profile updated successfully'})
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/profiles/<entity_id>/relationships', methods=['POST'])
def add_relationship(entity_id):
    """Add a relationship to a profile"""
    try:
        profile = Profile.query.filter_by(entity_id=entity_id).first()
        if not profile:
            return jsonify({'success': False, 'error': 'Profile not found'}), 404
        
        data = request.get_json()
        relationship = Relationship(
            profile_id=profile.id,
            related_entity_id=data['related_entity_id'],
            relation_type=data['relation_type']
        )
        
        db.session.add(relationship)
        db.session.commit()
        
        return jsonify({'success': True, 'message': 'Relationship added successfully'})
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/profiles/<entity_id>/date-of-birth', methods=['POST'])
def add_date_of_birth(entity_id):
    """Add date of birth to a profile"""
    try:
        profile = Profile.query.filter_by(entity_id=entity_id).first()
        if not profile:
            return jsonify({'success': False, 'error': 'Profile not found'}), 404
        
        data = request.get_json()
        
        # Remove existing date of birth if any
        if profile.date_of_birth:
            db.session.delete(profile.date_of_birth)
        
        date_of_birth = DateOfBirth(
            profile_id=profile.id,
            day=data['day'],
            month=data['month'],
            year=data['year']
        )
        
        db.session.add(date_of_birth)
        db.session.commit()
        
        return jsonify({'success': True, 'message': 'Date of birth added successfully'})
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/profiles/<entity_id>/country-associations', methods=['POST'])
def add_country_association(entity_id):
    """Add a country association to a profile"""
    try:
        profile = Profile.query.filter_by(entity_id=entity_id).first()
        if not profile:
            return jsonify({'success': False, 'error': 'Profile not found'}), 404
        
        data = request.get_json()
        country_association = CountryAssociation(
            profile_id=profile.id,
            country=data['country'],
            association_type=data['association_type']
        )
        
        db.session.add(country_association)
        db.session.commit()
        
        return jsonify({'success': True, 'message': 'Country association added successfully'})
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/profiles/<entity_id>/source-items', methods=['POST'])
def add_source_item(entity_id):
    """Add a source item to a profile"""
    try:
        profile = Profile.query.filter_by(entity_id=entity_id).first()
        if not profile:
            return jsonify({'success': False, 'error': 'Profile not found'}), 404
        
        data = request.get_json()
        source_item = SourceItem(
            profile_id=profile.id,
            url=data['url']
        )
        
        db.session.add(source_item)
        db.session.commit()
        
        return jsonify({'success': True, 'message': 'Source item added successfully'})
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/profiles/<entity_id>', methods=['DELETE'])
def delete_profile(entity_id):
    """Delete a profile"""
    try:
        profile = Profile.query.filter_by(entity_id=entity_id).first()
        if not profile:
            return jsonify({'success': False, 'error': 'Profile not found'}), 404
        
        db.session.delete(profile)
        db.session.commit()
        
        return jsonify({'success': True, 'message': 'Profile deleted successfully'})
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/search/<entity_id>', methods=['GET'])
def search_profile(entity_id):
    """Search for a profile by entity ID"""
    try:
        profile = Profile.query.filter_by(entity_id=entity_id).first()
        if not profile:
            return jsonify({'success': False, 'error': 'Profile not found'}), 404
        
        profile_data = {
            'id': profile.id,
            'entity_id': profile.entity_id,
            'first_name': profile.first_name,
            'last_name': profile.last_name,
            'alias': profile.alias,
            'phone_number': profile.phone_number,
            'full_address': profile.full_address,
            'relationships': [{
                'id': rel.id,
                'related_entity_id': rel.related_entity_id,
                'relation_type': rel.relation_type
            } for rel in profile.relationships],
            'date_of_birth': {
                'day': profile.date_of_birth.day,
                'month': profile.date_of_birth.month,
                'year': profile.date_of_birth.year
            } if profile.date_of_birth else None,
            'country_associations': [{
                'id': ca.id,
                'country': ca.country,
                'association_type': ca.association_type
            } for ca in profile.country_associations],
            'source_items': [{
                'id': si.id,
                'url': si.url
            } for si in profile.source_items],
            'created_at': profile.created_at.isoformat(),
            'updated_at': profile.updated_at.isoformat()
        }
        return jsonify({'success': True, 'profile': profile_data})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True, host='0.0.0.0', port=5000) 