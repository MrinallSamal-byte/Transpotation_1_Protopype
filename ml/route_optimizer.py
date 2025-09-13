import numpy as np
import pandas as pd
from sklearn.cluster import KMeans
import json
from datetime import datetime, timedelta

class RouteOptimizer:
    def __init__(self):
        self.traffic_zones = {}
        self.routes_cache = {}
        
    def load_traffic_data(self):
        """Load current traffic conditions"""
        # Simulate real-time traffic data
        zones = {
            'zone_1': {'lat': 20.354, 'lng': 85.818, 'traffic_density': 0.7, 'avg_speed': 45},
            'zone_2': {'lat': 20.27, 'lng': 85.82, 'traffic_density': 0.4, 'avg_speed': 60},
            'zone_3': {'lat': 20.26, 'lng': 85.84, 'traffic_density': 0.8, 'avg_speed': 35},
            'zone_4': {'lat': 20.30, 'lng': 85.85, 'traffic_density': 0.3, 'avg_speed': 65}
        }
        return zones
    
    def calculate_route_score(self, route_points, traffic_data):
        """Calculate route efficiency score"""
        total_distance = 0
        total_time = 0
        congestion_penalty = 0
        
        for i in range(len(route_points) - 1):
            # Calculate distance between points (simplified)
            lat1, lng1 = route_points[i]
            lat2, lng2 = route_points[i + 1]
            
            distance = np.sqrt((lat2 - lat1)**2 + (lng2 - lng1)**2) * 111  # Rough km conversion
            
            # Find nearest traffic zone
            min_zone_distance = float('inf')
            nearest_zone = None
            
            for zone_id, zone_data in traffic_data.items():
                zone_distance = np.sqrt((lat1 - zone_data['lat'])**2 + (lng1 - zone_data['lng'])**2)
                if zone_distance < min_zone_distance:
                    min_zone_distance = zone_distance
                    nearest_zone = zone_data
            
            if nearest_zone:
                travel_time = distance / nearest_zone['avg_speed']
                congestion_penalty += nearest_zone['traffic_density'] * distance
            else:
                travel_time = distance / 50  # Default speed
            
            total_distance += distance
            total_time += travel_time
        
        # Lower score is better
        route_score = total_time + (congestion_penalty * 0.5)
        return {
            'total_distance': round(total_distance, 2),
            'estimated_time': round(total_time * 60, 1),  # Convert to minutes
            'route_score': round(route_score, 3),
            'congestion_level': 'High' if congestion_penalty > 2 else 'Medium' if congestion_penalty > 1 else 'Low'
        }
    
    def find_optimal_route(self, start_lat, start_lng, end_lat, end_lng):
        """Find optimal route between two points"""
        traffic_data = self.load_traffic_data()
        
        # Generate multiple route options
        routes = []
        
        # Direct route
        direct_route = [(start_lat, start_lng), (end_lat, end_lng)]
        direct_score = self.calculate_route_score(direct_route, traffic_data)
        routes.append({
            'name': 'Direct Route',
            'points': direct_route,
            'metrics': direct_score
        })
        
        # Alternative route 1 (via waypoint)
        waypoint1_lat = start_lat + (end_lat - start_lat) * 0.3
        waypoint1_lng = start_lng + (end_lng - start_lng) * 0.7
        alt_route1 = [(start_lat, start_lng), (waypoint1_lat, waypoint1_lng), (end_lat, end_lng)]
        alt1_score = self.calculate_route_score(alt_route1, traffic_data)
        routes.append({
            'name': 'Alternative Route 1',
            'points': alt_route1,
            'metrics': alt1_score
        })
        
        # Alternative route 2 (via different waypoint)
        waypoint2_lat = start_lat + (end_lat - start_lat) * 0.7
        waypoint2_lng = start_lng + (end_lng - start_lng) * 0.3
        alt_route2 = [(start_lat, start_lng), (waypoint2_lat, waypoint2_lng), (end_lat, end_lng)]
        alt2_score = self.calculate_route_score(alt_route2, traffic_data)
        routes.append({
            'name': 'Alternative Route 2',
            'points': alt_route2,
            'metrics': alt2_score
        })
        
        # Sort routes by score (lower is better)
        routes.sort(key=lambda x: x['metrics']['route_score'])
        
        return routes
    
    def predict_toll_cost(self, route_distance, vehicle_type='car'):
        """Predict toll cost for route"""
        base_rate = {'car': 2.5, 'truck': 5.0, 'ev': 2.0}
        rate = base_rate.get(vehicle_type, 2.5)
        
        # Calculate toll based on distance and time of day
        hour = datetime.now().hour
        peak_multiplier = 1.5 if 7 <= hour <= 9 or 17 <= hour <= 19 else 1.0
        
        toll_cost = route_distance * rate * peak_multiplier
        return round(toll_cost, 2)
    
    def get_route_recommendations(self, start_lat, start_lng, end_lat, end_lng, vehicle_type='car'):
        """Get complete route recommendations"""
        routes = self.find_optimal_route(start_lat, start_lng, end_lat, end_lng)
        
        recommendations = []
        for route in routes:
            toll_cost = self.predict_toll_cost(route['metrics']['total_distance'], vehicle_type)
            
            recommendations.append({
                'route_name': route['name'],
                'distance': route['metrics']['total_distance'],
                'estimated_time': route['metrics']['estimated_time'],
                'congestion_level': route['metrics']['congestion_level'],
                'estimated_toll': toll_cost,
                'fuel_cost': round(route['metrics']['total_distance'] * 0.8, 2),  # Rough estimate
                'total_cost': round(toll_cost + (route['metrics']['total_distance'] * 0.8), 2),
                'route_points': route['points']
            })
        
        return recommendations
    
    def analyze_traffic_patterns(self):
        """Analyze traffic patterns for different times"""
        patterns = {}
        
        for hour in range(24):
            if 7 <= hour <= 9 or 17 <= hour <= 19:
                traffic_level = 'High'
                avg_speed = 35
            elif 10 <= hour <= 16:
                traffic_level = 'Medium'
                avg_speed = 50
            else:
                traffic_level = 'Low'
                avg_speed = 65
            
            patterns[f"{hour:02d}:00"] = {
                'traffic_level': traffic_level,
                'average_speed': avg_speed,
                'congestion_factor': 1.5 if traffic_level == 'High' else 1.2 if traffic_level == 'Medium' else 1.0
            }
        
        return patterns

if __name__ == "__main__":
    optimizer = RouteOptimizer()
    
    # Test route optimization
    start_lat, start_lng = 20.354, 85.818  # KIIT Square
    end_lat, end_lng = 20.27, 85.82        # Esplanade Mall
    
    print("Route Optimization Analysis:")
    recommendations = optimizer.get_route_recommendations(start_lat, start_lng, end_lat, end_lng, 'ev')
    
    for i, rec in enumerate(recommendations, 1):
        print(f"\nRoute {i}: {rec['route_name']}")
        print(f"Distance: {rec['distance']} km")
        print(f"Time: {rec['estimated_time']} minutes")
        print(f"Congestion: {rec['congestion_level']}")
        print(f"Total Cost: ₹{rec['total_cost']}")
    
    print(f"\nRecommended: {recommendations[0]['route_name']}")
    
    # Traffic patterns
    print("\nTraffic Patterns (next 6 hours):")
    patterns = optimizer.analyze_traffic_patterns()
    current_hour = datetime.now().hour
    
    for i in range(6):
        hour = (current_hour + i) % 24
        pattern = patterns[f"{hour:02d}:00"]
        print(f"{hour:02d}:00 - {pattern['traffic_level']} traffic, {pattern['average_speed']} km/h avg")