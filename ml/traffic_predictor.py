import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import StandardScaler
import joblib
import mysql.connector
from datetime import datetime, timedelta
import os
from dotenv import load_dotenv

load_dotenv()

class TrafficPredictor:
    def __init__(self):
        self.model = RandomForestRegressor(n_estimators=100, random_state=42)
        self.scaler = StandardScaler()
        self.is_trained = False
        
    def connect_db(self):
        return mysql.connector.connect(
            host=os.getenv('DB_HOST', 'localhost'),
            user=os.getenv('DB_USER', 'root'),
            password=os.getenv('DB_PASSWORD', ''),
            database=os.getenv('DB_NAME', 'smart_transport')
        )
    
    def generate_training_data(self):
        """Generate synthetic training data for traffic prediction"""
        np.random.seed(42)
        n_samples = 10000
        
        # Time features
        hours = np.random.randint(0, 24, n_samples)
        days = np.random.randint(0, 7, n_samples)  # 0=Monday, 6=Sunday
        
        # Weather (0=clear, 1=rain, 2=fog)
        weather = np.random.choice([0, 1, 2], n_samples, p=[0.7, 0.2, 0.1])
        
        # Vehicle count
        vehicle_count = np.random.randint(50, 500, n_samples)
        
        # Calculate traffic speed based on patterns
        base_speed = 60
        
        # Rush hour effects
        rush_hour_penalty = np.where(
            (hours >= 7) & (hours <= 9) | (hours >= 17) & (hours <= 19),
            -25, 0
        )
        
        # Weekend bonus
        weekend_bonus = np.where(days >= 5, 10, 0)
        
        # Weather penalty
        weather_penalty = weather * -10
        
        # Vehicle density penalty
        density_penalty = -(vehicle_count - 100) / 20
        
        # Random noise
        noise = np.random.normal(0, 5, n_samples)
        
        traffic_speed = (base_speed + rush_hour_penalty + weekend_bonus + 
                        weather_penalty + density_penalty + noise)
        traffic_speed = np.clip(traffic_speed, 10, 80)
        
        return pd.DataFrame({
            'hour': hours,
            'day_of_week': days,
            'weather': weather,
            'vehicle_count': vehicle_count,
            'traffic_speed': traffic_speed
        })
    
    def train_model(self):
        """Train the traffic prediction model"""
        print("Generating training data...")
        data = self.generate_training_data()
        
        features = ['hour', 'day_of_week', 'weather', 'vehicle_count']
        X = data[features]
        y = data['traffic_speed']
        
        # Scale features
        X_scaled = self.scaler.fit_transform(X)
        
        # Train model
        print("Training model...")
        self.model.fit(X_scaled, y)
        self.is_trained = True
        
        # Save model
        joblib.dump(self.model, 'ml/traffic_model.pkl')
        joblib.dump(self.scaler, 'ml/traffic_scaler.pkl')
        
        print(f"Model trained with R² score: {self.model.score(X_scaled, y):.3f}")
        return self.model.score(X_scaled, y)
    
    def load_model(self):
        """Load pre-trained model"""
        try:
            self.model = joblib.load('ml/traffic_model.pkl')
            self.scaler = joblib.load('ml/traffic_scaler.pkl')
            self.is_trained = True
            return True
        except FileNotFoundError:
            return False
    
    def predict_traffic(self, hour=None, day_of_week=None, weather=0, vehicle_count=200):
        """Predict traffic speed"""
        if not self.is_trained:
            if not self.load_model():
                self.train_model()
        
        now = datetime.now()
        if hour is None:
            hour = now.hour
        if day_of_week is None:
            day_of_week = now.weekday()
        
        features = np.array([[hour, day_of_week, weather, vehicle_count]])
        features_scaled = self.scaler.transform(features)
        
        prediction = self.model.predict(features_scaled)[0]
        return max(10, min(80, prediction))
    
    def get_live_data(self):
        """Get live traffic data from database"""
        try:
            conn = self.connect_db()
            cursor = conn.cursor()
            
            # Get recent vehicle data
            cursor.execute("""
                SELECT COUNT(*) as vehicle_count, AVG(lat) as avg_lat, AVG(lng) as avg_lng
                FROM vehicles 
                WHERE updated_at > NOW() - INTERVAL 1 HOUR
            """)
            
            result = cursor.fetchone()
            vehicle_count = result[0] if result[0] else 100
            
            conn.close()
            return {'vehicle_count': vehicle_count}
        except:
            return {'vehicle_count': 150}  # Default value
    
    def predict_congestion_zones(self):
        """Predict congestion in different zones"""
        zones = [
            {'name': 'NH-16 Bhubaneswar', 'base_traffic': 300},
            {'name': 'Cuttack Ring Road', 'base_traffic': 200},
            {'name': 'Puri-Konark Marine Drive', 'base_traffic': 150},
            {'name': 'Janpath Road', 'base_traffic': 250}
        ]
        
        predictions = []
        for zone in zones:
            speed = self.predict_traffic(vehicle_count=zone['base_traffic'])
            congestion_level = 'Low' if speed > 50 else 'Medium' if speed > 30 else 'High'
            
            predictions.append({
                'zone': zone['name'],
                'predicted_speed': round(speed, 1),
                'congestion_level': congestion_level,
                'vehicle_count': zone['base_traffic']
            })
        
        return predictions

if __name__ == "__main__":
    predictor = TrafficPredictor()
    
    # Train model if not exists
    if not predictor.load_model():
        predictor.train_model()
    
    # Test predictions
    print("\nCurrent Traffic Predictions:")
    current_speed = predictor.predict_traffic()
    print(f"Current predicted speed: {current_speed:.1f} km/h")
    
    print("\nZone Predictions:")
    zones = predictor.predict_congestion_zones()
    for zone in zones:
        print(f"{zone['zone']}: {zone['predicted_speed']} km/h ({zone['congestion_level']})")