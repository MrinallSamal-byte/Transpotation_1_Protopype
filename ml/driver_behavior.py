import numpy as np
import pandas as pd
from sklearn.ensemble import IsolationForest
from sklearn.preprocessing import StandardScaler
import joblib
from datetime import datetime

class DriverBehaviorAnalyzer:
    def __init__(self):
        self.anomaly_detector = IsolationForest(contamination=0.1, random_state=42)
        self.scaler = StandardScaler()
        self.is_trained = False
    
    def generate_driving_data(self, n_samples=5000):
        """Generate synthetic driving behavior data"""
        np.random.seed(42)
        
        # Normal driving patterns
        normal_speed = np.random.normal(50, 15, int(n_samples * 0.9))
        normal_acceleration = np.random.normal(0, 2, int(n_samples * 0.9))
        normal_braking = np.random.normal(-1, 1.5, int(n_samples * 0.9))
        normal_steering = np.random.normal(0, 10, int(n_samples * 0.9))
        
        # Anomalous patterns (harsh driving)
        harsh_speed = np.random.normal(80, 20, int(n_samples * 0.1))
        harsh_acceleration = np.random.normal(5, 3, int(n_samples * 0.1))
        harsh_braking = np.random.normal(-8, 2, int(n_samples * 0.1))
        harsh_steering = np.random.normal(0, 30, int(n_samples * 0.1))
        
        # Combine data
        speed = np.concatenate([normal_speed, harsh_speed])
        acceleration = np.concatenate([normal_acceleration, harsh_acceleration])
        braking = np.concatenate([normal_braking, harsh_braking])
        steering = np.concatenate([normal_steering, harsh_steering])
        
        return pd.DataFrame({
            'speed': np.clip(speed, 0, 120),
            'acceleration': acceleration,
            'braking': braking,
            'steering_angle': steering
        })
    
    def train_model(self):
        """Train anomaly detection model"""
        print("Training driver behavior model...")
        data = self.generate_driving_data()
        
        features = ['speed', 'acceleration', 'braking', 'steering_angle']
        X = data[features]
        X_scaled = self.scaler.fit_transform(X)
        
        self.anomaly_detector.fit(X_scaled)
        self.is_trained = True
        
        # Save model
        joblib.dump(self.anomaly_detector, 'ml/behavior_model.pkl')
        joblib.dump(self.scaler, 'ml/behavior_scaler.pkl')
        
        print("Driver behavior model trained successfully")
    
    def load_model(self):
        """Load pre-trained model"""
        try:
            self.anomaly_detector = joblib.load('ml/behavior_model.pkl')
            self.scaler = joblib.load('ml/behavior_scaler.pkl')
            self.is_trained = True
            return True
        except FileNotFoundError:
            return False
    
    def analyze_driving_event(self, speed, acceleration, braking, steering_angle):
        """Analyze single driving event"""
        if not self.is_trained:
            if not self.load_model():
                self.train_model()
        
        features = np.array([[speed, acceleration, braking, steering_angle]])
        features_scaled = self.scaler.transform(features)
        
        # Predict anomaly (-1 = anomaly, 1 = normal)
        is_anomaly = self.anomaly_detector.predict(features_scaled)[0] == -1
        anomaly_score = self.anomaly_detector.decision_function(features_scaled)[0]
        
        # Calculate driver score (0-100)
        base_score = 85
        
        # Speed penalty
        if speed > 80:
            base_score -= (speed - 80) * 0.5
        
        # Harsh acceleration penalty
        if abs(acceleration) > 4:
            base_score -= abs(acceleration) * 2
        
        # Harsh braking penalty
        if braking < -5:
            base_score -= abs(braking) * 3
        
        # Harsh steering penalty
        if abs(steering_angle) > 25:
            base_score -= abs(steering_angle) * 0.3
        
        driver_score = max(0, min(100, base_score))
        
        return {
            'is_anomaly': is_anomaly,
            'anomaly_score': round(anomaly_score, 3),
            'driver_score': round(driver_score, 1),
            'event_type': self._classify_event(speed, acceleration, braking, steering_angle)
        }
    
    def _classify_event(self, speed, acceleration, braking, steering_angle):
        """Classify driving event type"""
        if braking < -6:
            return 'Harsh Braking'
        elif acceleration > 4:
            return 'Rapid Acceleration'
        elif abs(steering_angle) > 30:
            return 'Sharp Turn'
        elif speed > 80:
            return 'Speeding'
        else:
            return 'Normal Driving'
    
    def generate_safety_recommendations(self, recent_events):
        """Generate safety recommendations based on driving patterns"""
        recommendations = []
        
        harsh_braking_count = sum(1 for event in recent_events if event.get('event_type') == 'Harsh Braking')
        speeding_count = sum(1 for event in recent_events if event.get('event_type') == 'Speeding')
        
        if harsh_braking_count > 3:
            recommendations.append("Maintain safe following distance to reduce harsh braking")
        
        if speeding_count > 2:
            recommendations.append("Monitor speed limits more carefully")
        
        avg_score = np.mean([event.get('driver_score', 85) for event in recent_events])
        if avg_score < 70:
            recommendations.append("Consider defensive driving course")
        
        return recommendations if recommendations else ["Keep up the safe driving!"]

if __name__ == "__main__":
    analyzer = DriverBehaviorAnalyzer()
    
    # Train model if not exists
    if not analyzer.load_model():
        analyzer.train_model()
    
    # Test analysis
    test_events = [
        (60, 2, -2, 5),    # Normal driving
        (85, 6, -8, 35),   # Harsh driving
        (45, 1, -1, 2),    # Smooth driving
    ]
    
    print("\nDriver Behavior Analysis:")
    for i, (speed, accel, brake, steer) in enumerate(test_events):
        result = analyzer.analyze_driving_event(speed, accel, brake, steer)
        print(f"Event {i+1}: {result['event_type']} - Score: {result['driver_score']}")
    
    # Generate recommendations
    recent_events = [analyzer.analyze_driving_event(*event) for event in test_events]
    recommendations = analyzer.generate_safety_recommendations(recent_events)
    print(f"\nRecommendations: {recommendations}")