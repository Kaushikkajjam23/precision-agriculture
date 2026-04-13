import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="space-y-6">
          <div className="text-6xl md:text-7xl mb-4">🌾</div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Precision Agriculture <span className="text-primary-green">Decision Support System</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Leverage machine learning to optimize crop yields and manage water resources efficiently. Get intelligent predictions tailored to your farm's conditions.
          </p>
          <button
            onClick={() => navigate('/predict')}
            className="mt-8 bg-gradient-to-r from-primary-green to-light-green text-white font-bold py-4 px-8 rounded-lg hover:shadow-lg transition text-lg"
          >
            Try It Now →
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Key Features
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition text-center">
            <div className="text-5xl mb-4">📊</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Real-time Prediction</h3>
            <p className="text-gray-600">
              Get instant predictions for crop yield based on soil conditions, temperature, rainfall, and fertilizer levels.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition text-center">
            <div className="text-5xl mb-4">💧</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Water Management</h3>
            <p className="text-gray-600">
              Optimize irrigation planning with AI-driven water requirement calculations to save resources and reduce costs.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition text-center">
            <div className="text-5xl mb-4">🎯</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Risk Assessment</h3>
            <p className="text-gray-600">
              Identify agricultural risks with color-coded alerts and actionable recommendations to protect your harvest.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gradient-to-r from-primary-green to-light-green py-16 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2 bg-white text-primary-green rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">1</div>
              <h4 className="font-semibold mb-2">Enter Parameters</h4>
              <p className="text-sm opacity-90">Input your soil and weather data using interactive sliders</p>
            </div>

            <div className="text-center">
              <div className="text-4xl font-bold mb-2 bg-white text-primary-green rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">2</div>
              <h4 className="font-semibold mb-2">ML Processing</h4>
              <p className="text-sm opacity-90">Our trained models analyze your data in real-time</p>
            </div>

            <div className="text-center">
              <div className="text-4xl font-bold mb-2 bg-white text-primary-green rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">3</div>
              <h4 className="font-semibold mb-2">Get Predictions</h4>
              <p className="text-sm opacity-90">Receive crop yield and water requirement forecasts</p>
            </div>

            <div className="text-center">
              <div className="text-4xl font-bold mb-2 bg-white text-primary-green rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">4</div>
              <h4 className="font-semibold mb-2">Make Decisions</h4>
              <p className="text-sm opacity-90">Use insights to optimize your farming practices</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Optimize Your Farm?</h2>
        <p className="text-lg text-gray-600 mb-8">Start making data-driven agricultural decisions today</p>
        <button
          onClick={() => navigate('/predict')}
          className="bg-gradient-to-r from-primary-green to-light-green text-white font-bold py-4 px-8 rounded-lg hover:shadow-lg transition text-lg"
        >
          Go to Predictor →
        </button>
      </section>
    </div>
  );
};

export default Home;
