import pandas as pd
import numpy as np
from sklearn.tree import DecisionTreeRegressor
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
import joblib
import os

class AgriculturalModel:
    def __init__(self):
        self.yield_model = None
        self.water_model = None
        self.feature_names = ['soil_moisture', 'temperature', 'rainfall', 'fertilizer']
        self.yield_feature_importance = None
        self.water_feature_importance = None
        
    def train_models(self, dataset_path):
        """Train both Decision Tree and Random Forest models"""
        # Load dataset
        df = pd.read_csv(dataset_path)
        
        # Prepare features and targets
        X = df[self.feature_names]
        y_yield = df['crop_yield']
        y_water = df['water_requirement']
        
        # Train-test split
        X_train, X_test, y_yield_train, y_yield_test = train_test_split(
            X, y_yield, test_size=0.2, random_state=42
        )
        _, _, y_water_train, y_water_test = train_test_split(
            X, y_water, test_size=0.2, random_state=42
        )
        
        # Train Decision Tree for crop yield
        print("Training Decision Tree for Crop Yield...")
        self.yield_model = DecisionTreeRegressor(
            max_depth=10,
            min_samples_split=5,
            min_samples_leaf=2,
            random_state=42
        )
        self.yield_model.fit(X_train, y_yield_train)
        yield_score = self.yield_model.score(X_test, y_yield_test)
        print(f"Crop Yield Model R² Score: {yield_score:.4f}")
        
        # Train Random Forest for water requirement
        print("Training Random Forest for Water Requirement...")
        self.water_model = RandomForestRegressor(
            n_estimators=100,
            max_depth=15,
            min_samples_split=5,
            min_samples_leaf=2,
            random_state=42,
            n_jobs=-1
        )
        self.water_model.fit(X_train, y_water_train)
        water_score = self.water_model.score(X_test, y_water_test)
        print(f"Water Requirement Model R² Score: {water_score:.4f}")
        
        # Store feature importances
        self.yield_feature_importance = dict(zip(self.feature_names, self.yield_model.feature_importances_))
        self.water_feature_importance = dict(zip(self.feature_names, self.water_model.feature_importances_))
        
        return yield_score, water_score
    
    def save_models(self, models_dir='models'):
        """Save trained models to disk"""
        os.makedirs(models_dir, exist_ok=True)
        
        if self.yield_model:
            joblib.dump(self.yield_model, os.path.join(models_dir, 'crop_yield_model.pkl'))
            print(f"Saved crop yield model to {models_dir}/crop_yield_model.pkl")
        
        if self.water_model:
            joblib.dump(self.water_model, os.path.join(models_dir, 'water_req_model.pkl'))
            print(f"Saved water requirement model to {models_dir}/water_req_model.pkl")
    
    def load_models(self, models_dir='models'):
        """Load trained models from disk"""
        yield_path = os.path.join(models_dir, 'crop_yield_model.pkl')
        water_path = os.path.join(models_dir, 'water_req_model.pkl')
        
        if os.path.exists(yield_path):
            self.yield_model = joblib.load(yield_path)
            print(f"Loaded crop yield model from {yield_path}")
        
        if os.path.exists(water_path):
            self.water_model = joblib.load(water_path)
            print(f"Loaded water requirement model from {water_path}")
        
        return self.yield_model is not None and self.water_model is not None
    
    def predict(self, soil_moisture, temperature, rainfall, fertilizer):
        """Make predictions for crop yield and water requirement"""
        if not self.yield_model or not self.water_model:
            raise Exception("Models not trained or loaded")
        
        # Prepare input
        X = np.array([[soil_moisture, temperature, rainfall, fertilizer]])
        
        # Make predictions
        crop_yield = float(self.yield_model.predict(X)[0])
        water_requirement = float(self.water_model.predict(X)[0])
        
        # Determine recommendation and risk level
        recommendation, risk_level = self._generate_recommendation(
            soil_moisture, temperature, rainfall, fertilizer, crop_yield, water_requirement
        )
        
        return {
            'crop_yield': round(crop_yield, 2),
            'water_requirement': round(water_requirement, 0),
            'recommendation': recommendation,
            'risk_level': risk_level
        }
    
    def _generate_recommendation(self, soil_moisture, temperature, rainfall, fertilizer, crop_yield, water_requirement):
        """Generate recommendation and risk level based on inputs and predictions"""
        risk_score = 0
        recommendations = []
        
        # Evaluate soil moisture
        if soil_moisture < 30:
            risk_score += 2
            recommendations.append("⚠️ Soil moisture is low. Increase irrigation.")
        elif soil_moisture > 75:
            risk_score += 1
            recommendations.append("⚠️ Soil moisture is high. Risk of waterlogging.")
        else:
            recommendations.append("✓ Soil moisture is optimal.")
        
        # Evaluate temperature
        if temperature < 20:
            risk_score += 1
            recommendations.append("⚠️ Temperature is low. Monitor crop growth.")
        elif temperature > 40:
            risk_score += 2
            recommendations.append("⚠️ Temperature is very high. Provide shade/cooling.")
        else:
            recommendations.append("✓ Temperature is suitable.")
        
        # Evaluate rainfall
        if rainfall < 100:
            risk_score += 1
            recommendations.append("💧 Low rainfall. Supplement with irrigation.")
        elif rainfall > 350:
            recommendations.append("⚠️ High rainfall. Monitor for waterlogging.")
        else:
            recommendations.append("✓ Rainfall is adequate.")
        
        # Evaluate fertilizer
        if fertilizer < 40:
            risk_score += 1
            recommendations.append("🌱 Low fertilizer application. Consider increasing.")
        elif fertilizer > 100:
            risk_score += 1
            recommendations.append("⚠️ High fertilizer application. Risk of over-nutrition.")
        else:
            recommendations.append("✓ Fertilizer levels are good.")
        
        # Determine risk level
        if risk_score >= 4:
            risk_level = "high"
        elif risk_score >= 2:
            risk_level = "medium"
        else:
            risk_level = "low"
        
        # Create main recommendation
        if crop_yield < 3.0:
            main_rec = "Expected yield is low. Review agricultural practices."
        elif crop_yield < 5.0:
            main_rec = "Moderate irrigation and fertilizer management recommended."
        else:
            main_rec = "Expected yield is good. Maintain current practices."
        
        recommendation = main_rec + " " + " ".join(recommendations)
        
        return recommendation, risk_level

# Initialize and train
if __name__ == "__main__":
    model = AgriculturalModel()
    model.train_models('dataset.csv')
    model.save_models('models')
    
    # Test prediction
    result = model.predict(45, 28, 180, 65)
    print("\nTest Prediction:")
    print(result)
