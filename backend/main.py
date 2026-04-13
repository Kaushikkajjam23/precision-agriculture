from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
from model import AgriculturalModel

# Initialize FastAPI app
app = FastAPI(
    title="Precision Agriculture Decision Support System",
    description="ML-powered prediction system for crop yield and water requirements",
    version="1.0.0"
)

# CORS middleware for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global model instance and prediction history
model = None
prediction_history = []

class PredictionInput(BaseModel):
    soil_moisture: float
    temperature: float
    rainfall: float
    fertilizer: float

class PredictionResponse(BaseModel):
    crop_yield: float
    water_requirement: float
    recommendation: str
    risk_level: str

@app.on_event("startup")
def startup_event():
    """Initialize model on startup"""
    global model
    print("Starting Precision Agriculture API...")
    
    model = AgriculturalModel()
    
    # Try to load existing models, if not found, train new ones
    models_dir = 'models'
    if not model.load_models(models_dir):
        print("Models not found. Training new models...")
        if os.path.exists('dataset.csv'):
            model.train_models('dataset.csv')
            model.save_models(models_dir)
        else:
            raise Exception("dataset.csv not found")
    
    print("✓ Models loaded successfully")
    print(f"Ready for predictions on http://localhost:8000")

@app.get("/", tags=["Health"])
def health_check():
    """Health check endpoint"""
    return {
        "status": "ok",
        "message": "Precision Agriculture API is running",
        "version": "1.0.0"
    }

@app.post("/predict", response_model=PredictionResponse, tags=["Prediction"])
def predict(input_data: PredictionInput):
    """
    Predict crop yield and water requirement based on agricultural inputs.
    
    Parameters:
    - soil_moisture: Soil moisture percentage (20-80%)
    - temperature: Temperature in Celsius (15-45°C)
    - rainfall: Rainfall in millimeters (50-400mm)
    - fertilizer: Fertilizer used in kg/hectare (20-120)
    
    Returns:
    - crop_yield: Predicted crop yield in tons/hectare
    - water_requirement: Predicted water requirement in liters/day
    - recommendation: Text-based recommendation for farmer
    - risk_level: Risk assessment (low/medium/high)
    """
    try:
        if model is None:
            raise HTTPException(status_code=500, detail="Model not initialized")
        
        # Validate inputs
        if not (20 <= input_data.soil_moisture <= 80):
            raise HTTPException(status_code=400, detail="Soil moisture must be between 20-80%")
        if not (15 <= input_data.temperature <= 45):
            raise HTTPException(status_code=400, detail="Temperature must be between 15-45°C")
        if not (50 <= input_data.rainfall <= 400):
            raise HTTPException(status_code=400, detail="Rainfall must be between 50-400mm")
        if not (20 <= input_data.fertilizer <= 120):
            raise HTTPException(status_code=400, detail="Fertilizer must be between 20-120 kg/hectare")
        
        # Make prediction
        result = model.predict(
            input_data.soil_moisture,
            input_data.temperature,
            input_data.rainfall,
            input_data.fertilizer
        )
        
        # Add to history (keep last 10)
        history_entry = {
            'soil_moisture': input_data.soil_moisture,
            'temperature': input_data.temperature,
            'rainfall': input_data.rainfall,
            'fertilizer': input_data.fertilizer,
            'crop_yield': result['crop_yield'],
            'water_requirement': result['water_requirement'],
            'risk_level': result['risk_level']
        }
        prediction_history.insert(0, history_entry)
        if len(prediction_history) > 10:
            prediction_history.pop()
        
        print(f"Prediction made: Yield={result['crop_yield']}, Water={result['water_requirement']}")
        
        return result
    
    except Exception as e:
        print(f"Error in prediction: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/history", tags=["History"])
def get_history():
    """Get last 10 predictions"""
    return {
        "count": len(prediction_history),
        "predictions": prediction_history
    }

@app.get("/model-info", tags=["Model"])
def get_model_info():
    """Get information about trained models"""
    if model is None:
        raise HTTPException(status_code=500, detail="Model not initialized")
    
    return {
        "yield_model": {
            "type": "Decision Tree Regressor",
            "features": model.feature_names,
            "feature_importance": model.yield_feature_importance
        },
        "water_model": {
            "type": "Random Forest Regressor",
            "features": model.feature_names,
            "feature_importance": model.water_feature_importance
        }
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
