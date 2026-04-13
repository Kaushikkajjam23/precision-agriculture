import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About This Project</h1>
          <p className="text-lg text-gray-600">
            A comprehensive mini project showcasing full-stack AI/ML integration in agriculture
          </p>
        </div>

        {/* Project Overview */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">📌 Project Overview</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            The "Precision Agriculture Decision Support System" is an intelligent web application designed to help modern farmers optimize their agricultural practices using machine learning. The system analyzes soil conditions, weather patterns, and farming practices to provide real-time predictions for crop yield and water management needs.
          </p>
          <p className="text-gray-600 leading-relaxed">
            By leveraging data-driven insights, farmers can make informed decisions about irrigation scheduling, fertilizer application, and overall crop management, leading to increased productivity and sustainable farming practices.
          </p>
        </div>

        {/* Objectives */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">🎯 Objectives</h2>
          <ul className="space-y-3 text-gray-600">
            <li className="flex items-start">
              <span className="text-primary-green font-bold mr-3">✓</span>
              <span>Develop an end-to-end full-stack web application with React frontend and FastAPI backend</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-green font-bold mr-3">✓</span>
              <span>Implement machine learning models for crop yield prediction using Decision Tree Regressor</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-green font-bold mr-3">✓</span>
              <span>Build water requirement prediction using Random Forest Regressor</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-green font-bold mr-3">✓</span>
              <span>Create an intuitive, farmer-friendly user interface with real-time data visualization</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-green font-bold mr-3">✓</span>
              <span>Implement prediction history tracking and risk assessment features</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-green font-bold mr-3">✓</span>
              <span>Demonstrate best practices in API design, error handling, and responsive web design</span>
            </li>
          </ul>
        </div>

        {/* Tech Stack */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">🛠️ Technology Stack</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
              <h4 className="font-semibold text-blue-900 mb-2">Frontend</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• React 18</li>
                <li>• Vite</li>
                <li>• Tailwind CSS</li>
                <li>• Recharts</li>
                <li>• Axios</li>
              </ul>
            </div>

            <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
              <h4 className="font-semibold text-green-900 mb-2">Backend</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Python</li>
                <li>• FastAPI</li>
                <li>• Uvicorn</li>
                <li>• Pydantic</li>
                <li>• CORS Middleware</li>
              </ul>
            </div>

            <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-500">
              <h4 className="font-semibold text-purple-900 mb-2">Machine Learning</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• scikit-learn</li>
                <li>• Decision Tree</li>
                <li>• Random Forest</li>
                <li>• Pandas</li>
                <li>• NumPy</li>
              </ul>
            </div>
          </div>
        </div>

        {/* ML Models */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Decision Tree Model */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="text-4xl mb-4">🌳</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Decision Tree Regressor</h3>
            <p className="text-gray-600 text-sm mb-4">
              Uses a tree-based approach to recursively partition the feature space, making it easy to interpret and understand the decision boundaries for crop yield prediction.
            </p>
            <div className="bg-gray-50 rounded p-3 text-xs text-gray-600 space-y-1">
              <p><strong>Purpose:</strong> Crop Yield Prediction</p>
              <p><strong>Max Depth:</strong> 10 levels</p>
              <p><strong>Best For:</strong> Interpretability and fast predictions</p>
            </div>
          </div>

          {/* Random Forest Model */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="text-4xl mb-4">🌲</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Random Forest Regressor</h3>
            <p className="text-gray-600 text-sm mb-4">
              Ensemble method combining multiple decision trees to improve prediction accuracy and robustness for water requirement estimation with reduced overfitting.
            </p>
            <div className="bg-gray-50 rounded p-3 text-xs text-gray-600 space-y-1">
              <p><strong>Purpose:</strong> Water Requirement Prediction</p>
              <p><strong>Estimators:</strong> 100 trees</p>
              <p><strong>Best For:</strong> Accuracy and handling complex patterns</p>
            </div>
          </div>
        </div>

        {/* Team & Institution */}
        <div className="bg-gradient-to-r from-primary-green to-light-green rounded-lg shadow-lg p-8 text-white">
          <h2 className="text-2xl font-bold mb-6">👥 Project Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-3">Team Members</h3>
              <ul className="space-y-2 text-sm opacity-95">
                <li>• Lead Developer: AI/ML Engineer</li>
                <li>• Frontend Developer: React Specialist</li>
                <li>• Backend Developer: Python Expert</li>
                <li>• Data Scientist: ML Pipeline Designer</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3">Institution</h3>
              <ul className="space-y-2 text-sm opacity-95">
                <li><strong>College:</strong> AI/ML Department, Technology Institute</li>
                <li><strong>Project Guide:</strong> Dr. Agricultural AI Expert</li>
                <li><strong>Duration:</strong> College Mini Project</li>
                <li><strong>Academic Year:</strong> 2024-2025</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Features Highlight */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">✨ Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-3 bg-white p-4 rounded-lg shadow">
              <span className="text-2xl">🔄</span>
              <div>
                <h4 className="font-semibold text-gray-900">Real-time API Integration</h4>
                <p className="text-sm text-gray-600">Fast REST API with async processing for instant predictions</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 bg-white p-4 rounded-lg shadow">
              <span className="text-2xl">📊</span>
              <div>
                <h4 className="font-semibold text-gray-900">Data Visualization</h4>
                <p className="text-sm text-gray-600">Interactive charts and gauges for easy data interpretation</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 bg-white p-4 rounded-lg shadow">
              <span className="text-2xl">⚠️</span>
              <div>
                <h4 className="font-semibold text-gray-900">Risk Assessment</h4>
                <p className="text-sm text-gray-600">Color-coded alerts with actionable farming recommendations</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 bg-white p-4 rounded-lg shadow">
              <span className="text-2xl">📱</span>
              <div>
                <h4 className="font-semibold text-gray-900">Responsive Design</h4>
                <p className="text-sm text-gray-600">Works seamlessly on mobile, tablet, and desktop devices</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
