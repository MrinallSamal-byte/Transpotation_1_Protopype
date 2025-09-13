from flask import Flask, request, jsonify
from flask_cors import CORS
import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from traffic_predictor import TrafficPredictor
from driver_behavior import DriverBehaviorAnalyzer
from route_optimizer import RouteOptimizer

app = Flask(__name__)
CORS(app)

# Initialize ML models
traffic_predictor = TrafficPredictor()
behavior_analyzer = DriverBehaviorAnalyzer()
route_optimizer = RouteOptimizer()

# Load or train models on startup
if not traffic_predictor.load_model():
    traffic_predictor.train_model()

if not behavior_analyzer.load_model():
    behavior_analyzer.train_model()

@app.route('/api/ml/traffic/predict', methods=['GET'])
def predict_traffic():
    """Predict current traffic conditions"""
    try:
        hour = request.args.get('hour', type=int)
        day_of_week = request.args.get('day_of_week', type=int)
        weather = request.args.get('weather', 0, type=int)
        vehicle_count = request.args.get('vehicle_count', 200, type=int)
        
        prediction = traffic_predictor.predict_traffic(hour, day_of_week, weather, vehicle_count)
        
        return jsonify({
            'predicted_speed': round(prediction, 1),
            'congestion_level': 'High' if prediction < 30 else 'Medium' if prediction < 50 else 'Low',
            'timestamp': str(datetime.now())
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/ml/traffic/zones', methods=['GET'])
def get_zone_predictions():
    """Get traffic predictions for all zones"""
    try:
        zones = traffic_predictor.predict_congestion_zones()
        return jsonify({'zones': zones})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/ml/behavior/analyze', methods=['POST'])
def analyze_behavior():
    """Analyze driving behavior event"""
    try:
        data = request.json
        speed = data.get('speed', 50)
        acceleration = data.get('acceleration', 0)
        braking = data.get('braking', 0)
        steering_angle = data.get('steering_angle', 0)
        
        result = behavior_analyzer.analyze_driving_event(speed, acceleration, braking, steering_angle)
        
        return jsonify(result)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/ml/behavior/recommendations', methods=['POST'])
def get_safety_recommendations():
    """Get safety recommendations based on recent events"""
    try:
        events = request.json.get('events', [])
        recommendations = behavior_analyzer.generate_safety_recommendations(events)
        
        return jsonify({'recommendations': recommendations})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/ml/route/optimize', methods=['POST'])
def optimize_route():
    """Get optimized route recommendations"""
    try:
        data = request.json
        start_lat = data.get('start_lat')
        start_lng = data.get('start_lng')
        end_lat = data.get('end_lat')
        end_lng = data.get('end_lng')
        vehicle_type = data.get('vehicle_type', 'car')
        
        if not all([start_lat, start_lng, end_lat, end_lng]):
            return jsonify({'error': 'Missing coordinates'}), 400
        
        recommendations = route_optimizer.get_route_recommendations(
            start_lat, start_lng, end_lat, end_lng, vehicle_type
        )
        
        return jsonify({'routes': recommendations})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/ml/traffic/patterns', methods=['GET'])
def get_traffic_patterns():
    """Get traffic patterns for different times"""
    try:
        patterns = route_optimizer.analyze_traffic_patterns()
        return jsonify({'patterns': patterns})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/ml/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'models_loaded': {
            'traffic_predictor': traffic_predictor.is_trained,
            'behavior_analyzer': behavior_analyzer.is_trained
        }
    })

if __name__ == '__main__':
    print("Starting ML API server...")
    print("Available endpoints:")
    print("- GET  /api/ml/traffic/predict")
    print("- GET  /api/ml/traffic/zones") 
    print("- POST /api/ml/behavior/analyze")
    print("- POST /api/ml/behavior/recommendations")
    print("- POST /api/ml/route/optimize")
    print("- GET  /api/ml/traffic/patterns")
    print("- GET  /api/ml/health")
    
    app.run(host='0.0.0.0', port=5001, debug=True)