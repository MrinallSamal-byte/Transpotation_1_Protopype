#!/usr/bin/env python3
"""
Smart Transport ML Module Runner
Trains models and starts the ML API server
"""

import os
import sys
from datetime import datetime

def setup_models():
    """Initialize and train all ML models"""
    print("🚀 Smart Transport ML Module Setup")
    print("=" * 50)
    
    try:
        # Import and setup traffic predictor
        print("📊 Setting up Traffic Predictor...")
        from traffic_predictor import TrafficPredictor
        traffic_model = TrafficPredictor()
        
        if not traffic_model.load_model():
            print("   Training new traffic model...")
            score = traffic_model.train_model()
            print(f"   ✅ Traffic model trained (R² = {score:.3f})")
        else:
            print("   ✅ Traffic model loaded from cache")
        
        # Import and setup behavior analyzer
        print("🚗 Setting up Driver Behavior Analyzer...")
        from driver_behavior import DriverBehaviorAnalyzer
        behavior_model = DriverBehaviorAnalyzer()
        
        if not behavior_model.load_model():
            print("   Training new behavior model...")
            behavior_model.train_model()
            print("   ✅ Behavior model trained")
        else:
            print("   ✅ Behavior model loaded from cache")
        
        # Test predictions
        print("🧪 Testing Models...")
        
        # Test traffic prediction
        current_speed = traffic_model.predict_traffic()
        print(f"   Traffic prediction test: {current_speed:.1f} km/h")
        
        # Test behavior analysis
        test_result = behavior_model.analyze_driving_event(60, 2, -2, 5)
        print(f"   Behavior analysis test: Score {test_result['driver_score']}")
        
        print("✅ All models ready!")
        return True
        
    except Exception as e:
        print(f"❌ Error setting up models: {e}")
        return False

def start_api_server():
    """Start the ML API server"""
    print("\n🌐 Starting ML API Server...")
    print("   Server will run on http://localhost:5001")
    print("   Press Ctrl+C to stop")
    print("-" * 50)
    
    try:
        from ml_api import app
        app.run(host='0.0.0.0', port=5001, debug=False)
    except KeyboardInterrupt:
        print("\n👋 ML API Server stopped")
    except Exception as e:
        print(f"❌ Server error: {e}")

def main():
    """Main execution function"""
    print(f"Started at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    
    # Setup models first
    if setup_models():
        # Start API server
        start_api_server()
    else:
        print("❌ Failed to setup models. Exiting.")
        sys.exit(1)

if __name__ == "__main__":
    main()