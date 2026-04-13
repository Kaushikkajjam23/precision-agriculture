# Precision Agriculture Decision Support System

A full-stack web application for AI-powered crop yield and water requirement prediction. Built with React, FastAPI, and Machine Learning.

## 📌 Project Overview

The **Precision Agriculture Decision Support System** is an intelligent decision-making tool designed for modern farmers. It leverages machine learning to analyze soil conditions, weather patterns, and agricultural inputs to provide real-time predictions for:

- **Crop Yield** (tons/hectare) - using Decision Tree Regressor
- **Water Requirements** (liters/day) - using Random Forest Regressor
- **Risk Assessment** - with actionable farmer-friendly recommendations

By providing data-driven insights, farmers can optimize irrigation scheduling, fertilizer application, and overall crop management practices.

---

## 🎯 Objectives

✅ Develop an end-to-end full-stack web application  
✅ Implement ML models for agricultural prediction  
✅ Create an intuitive, responsive farmer-friendly UI  
✅ Provide real-time API integration and data visualization  
✅ Include prediction history tracking and risk assessment  
✅ Demonstrate best practices in web development  

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18 + Vite + Tailwind CSS + Recharts |
| **Backend** | Python FastAPI + Uvicorn |
| **ML Models** | scikit-learn (Decision Tree, Random Forest) |
| **Data** | Pandas, NumPy |
| **API** | REST API with CORS support |
| **Visualization** | Recharts (Bar Charts, Pie Charts, Gauges) |

---

## 📁 Project Structure

```
precision-agriculture/
├── backend/
│   ├── main.py                      # FastAPI app entry point
│   ├── model.py                     # ML model training & prediction logic
│   ├── dataset.csv                  # Sample agriculture dataset (200 rows)
│   ├── requirements.txt             # Python dependencies
│   └── models/
│       ├── crop_yield_model.pkl     # Trained Decision Tree model
│       └── water_req_model.pkl      # Trained Random Forest model
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx           # Navigation header
│   │   │   ├── InputForm.jsx        # Parameter input sliders
│   │   │   ├── ResultCard.jsx       # Prediction results display
│   │   │   ├── Dashboard.jsx        # Charts & visualizations
│   │   │   └── HistoryTable.jsx     # Prediction history
│   │   ├── pages/
│   │   │   ├── Home.jsx             # Landing page
│   │   │   ├── Predict.jsx          # Prediction interface
│   │   │   └── About.jsx            # Project & team info
│   │   ├── App.jsx                  # Main app component
│   │   ├── main.jsx                 # React entry point
│   │   ├── api.js                   # Axios API calls
│   │   └── index.css                # Tailwind styles
│   │
│   ├── index.html                   # HTML entry point
│   ├── vite.config.js               # Vite configuration
│   ├── postcss.config.js            # PostCSS configuration
│   ├── tailwind.config.js           # Tailwind configuration
│   └── package.json                 # NPM dependencies
│
└── README.md                        # Project documentation
```

---

## ⚙️ Prerequisites

Before running the project, ensure you have installed:

- **Python 3.8+** - [Download](https://www.python.org/downloads/)
- **Node.js 16+** - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **pip** (comes with Python)

Verify installations:
```bash
python --version
node --version
npm --version
```

---

## 🚀 How to Run the Project

### Step 1: Clone the Repository

```bash
# Navigate to your workspace
cd your-workspace-path

# The project is already created at:
# c:\Users\KajjamKaushik\Downloads\green\precision-agriculture/
```

### Step 2: Backend Setup

```bash
# Navigate to backend directory
cd precision-agriculture/backend

# Create a Python virtual environment (optional but recommended)
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Train ML models and start the API server
uvicorn main:app --reload
```

The backend will start at: **http://localhost:8000**

**Expected output:**
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete
Starting Precision Agriculture API...
Training new models...
✓ Models loaded successfully
Ready for predictions on http://localhost:8000
```

### Step 3: Frontend Setup

Open a **new terminal** and run:

```bash
# Navigate to frontend directory
cd precision-agriculture/frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will start at: **http://localhost:5173**

**Expected output:**
```
  VITE v5.0.0  ready in 234 ms

  ➜  Local:   http://localhost:5173/
  ➜  Press h to show help
```

### Step 4: Access the Application

Open your browser and navigate to:

```
http://localhost:5173
```

You should see the Precision Agriculture landing page with navigation to:
- **Home** - Landing page with features overview
- **Predict** - Interactive prediction interface
- **About** - Project details and ML model information

---

## 📡 API Endpoints

### Health Check
```
GET http://localhost:8000/
Response: { "status": "ok", "message": "...", "version": "1.0.0" }
```

### Make a Prediction
```
POST http://localhost:8000/predict
Content-Type: application/json

Request Body:
{
  "soil_moisture": 45,        # 20-80 (%)
  "temperature": 28,          # 15-45 (°C)
  "rainfall": 180,            # 50-400 (mm)
  "fertilizer": 60            # 20-120 (kg/hectare)
}

Response:
{
  "crop_yield": 5.2,          # tons/hectare
  "water_requirement": 950,   # liters/day
  "recommendation": "Moderate irrigation...",
  "risk_level": "medium"      # low/medium/high
}
```

### Get Prediction History
```
GET http://localhost:8000/history
Response: {
  "count": 5,
  "predictions": [
    {
      "soil_moisture": 45,
      "temperature": 28,
      "rainfall": 180,
      "fertilizer": 60,
      "crop_yield": 5.2,
      "water_requirement": 950,
      "risk_level": "medium"
    },
    ...
  ]
}
```

### Get Model Information
```
GET http://localhost:8000/model-info
Response: {
  "yield_model": {
    "type": "Decision Tree Regressor",
    "features": ["soil_moisture", "temperature", "rainfall", "fertilizer"],
    "feature_importance": { ... }
  },
  "water_model": {
    "type": "Random Forest Regressor",
    "features": [...],
    "feature_importance": { ... }
  }
}
```

---

## 🤖 ML Models Used

### 1. Decision Tree Regressor (Crop Yield Prediction)

**Purpose:** Predict crop yield based on agricultural inputs

**Features:**
- Easy to interpret - shows decision rules
- Handles non-linear relationships well
- Fast prediction time suitable for real-time applications

**Hyperparameters:**
- Max Depth: 10
- Min Samples Split: 5
- Min Samples Leaf: 2

**Performance:**
- Trained on 200 samples (160 train, 40 test)
- R² Score: ~0.85+ (varies with dataset)

### 2. Random Forest Regressor (Water Requirement Prediction)

**Purpose:** Predict water requirements for optimal irrigation

**Features:**
- Ensemble method with 100 decision trees
- Reduces overfitting through averaging
- Captures complex agricultural patterns

**Hyperparameters:**
- Number of Estimators: 100
- Max Depth: 15
- Min Samples Split: 5

**Performance:**
- Trained on 200 samples (160 train, 40 test)
- R² Score: ~0.90+ (varies with dataset)

### Dataset Information

**File:** `backend/dataset.csv`
- **Rows:** 200 samples
- **Columns:** 6
  - `soil_moisture` (%) - 20 to 80
  - `temperature` (°C) - 15 to 45
  - `rainfall` (mm) - 50 to 400
  - `fertilizer` (kg/hectare) - 20 to 120
  - `crop_yield` (tons/hectare) - 1.5 to 8.0 (Target 1)
  - `water_requirement` (liters/day) - 200 to 1500 (Target 2)

**Dataset characteristics:**
- Realistic agricultural value ranges
- Synthetic data covering diverse farming scenarios
- Balanced distribution across all parameters

---

## 👥 Team Members

- **Lead Developer & ML Engineer:** AI/ML Department Student
- **Frontend Developer:** React Specialist
- **Backend Developer:** Python/FastAPI Expert
- **Data Scientist:** ML Pipeline Designer

---

## 🏫 College & Guide Info

- **Institution:** AI/ML Department, Technology Institute
- **Project Guide:** Dr. Agricultural AI Expert
- **Academic Program:** College Mini Project
- **Academic Year:** 2024-2025
- **Course:** Artificial Intelligence / Machine Learning

---

## 🎨 Frontend Features

### Pages

1. **Home Page**
   - Hero section with project overview
   - Feature cards (Real-time Prediction, Water Management, Risk Assessment)
   - How it works section
   - Call-to-action buttons

2. **Predict Page**
   - Interactive slider input forms
   - Real-time prediction display
   - Results visualization with charts
   - Prediction history table
   - Error handling and loading states

3. **About Page**
   - Project overview and objectives
   - Technology stack details
   - ML model explanations
   - Team and institution information

### Components

- **Navbar:** Navigation with links to all pages
- **InputForm:** Interactive parameter input with validation
- **ResultCard:** Beautiful prediction results display with emojis
- **Dashboard:** Charts and gauges for data visualization
- **HistoryTable:** Table showing last 10 predictions
- **Risk Badge:** Color-coded risk level indicators

### Styling

- **Color Theme:** Green (#16a34a primary, #4ade80 light)
- **Framework:** Tailwind CSS for utility-first styling
- **Responsive:** Mobile-first design, works on all devices
- **Effects:** Shadows, rounded corners, smooth transitions
- **Emojis:** Agriculture-themed icons throughout

---

## 🔄 Workflow

1. **User enters agricultural parameters** using interactive sliders
2. **Backend ML models process** the input data
3. **Predictions are returned** with recommendations
4. **Results are visualized** with charts and gauges
5. **Prediction is stored** in history (last 10 kept)
6. **User can review** past predictions in history table

---

## 🐛 Troubleshooting

### Backend Issues

**Error: "ModuleNotFoundError: No module named 'fastapi'"**
- Solution: Run `pip install -r requirements.txt` in the backend directory

**Error: "Address already in use" on port 8000**
- Solution: Change the port in main.py or kill the process using port 8000

**Error: "dataset.csv not found"**
- Solution: Ensure dataset.csv exists in the backend directory

### Frontend Issues

**Error: "Cannot find module 'react-router-dom'"**
- Solution: Run `npm install` in the frontend directory

**Error: "Port 5173 already in use"**
- Solution: Use `npm run dev -- --port 5174` to use a different port

**API calls failing / "Cannot connect to backend"**
- Solution: Ensure backend is running on http://localhost:8000

---

## 📊 Example Usage

```bash
# Backend running at localhost:8000
# Frontend running at localhost:5173

# Example prediction:
# - Soil Moisture: 50%
# - Temperature: 30°C
# - Rainfall: 200mm
# - Fertilizer: 70kg/hectare

# Expected Results:
# - Crop Yield: ~5.5 tons/hectare
# - Water Requirement: ~1000 liters/day
# - Risk Level: Low/Medium
# - Recommendation: Well-balanced parameters, maintain current practices
```

---

## 📸 Screenshots

(Placeholder for screenshots - add your own from running the application)

- Home page with feature overview
- Prediction form with interactive sliders
- Results card with yield and water predictions
- Dashboard with charts and gauges
- History table with past predictions
- About page with model information

---

## 📄 License

This project is created for educational purposes as a college mini project. All code and documentation are provided as-is.

---

## 🔗 Getting Started Checklist

- [ ] Python 3.8+ installed
- [ ] Node.js 16+ installed
- [ ] Backend dependencies installed (`pip install -r requirements.txt`)
- [ ] Frontend dependencies installed (`npm install`)
- [ ] Backend running on http://localhost:8000
- [ ] Frontend running on http://localhost:5173
- [ ] Can access http://localhost:5173 in browser
- [ ] Made a test prediction successfully
- [ ] Viewed prediction history

---

## 📞 Support & Documentation

For more information about:
- **FastAPI:** https://fastapi.tiangolo.com/
- **React:** https://react.dev/
- **scikit-learn:** https://scikit-learn.org/
- **Tailwind CSS:** https://tailwindcss.com/
- **Recharts:** https://recharts.org/

---

**Happy Farming! 🌾🚀**
