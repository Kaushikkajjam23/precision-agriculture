import React, { useState } from 'react';
import InputForm from '../components/InputForm';
import ResultCard from '../components/ResultCard';
import Dashboard from '../components/Dashboard';
import HistoryTable from '../components/HistoryTable';

const Predict = () => {
  const [result, setResult] = useState(null);
  const [inputData, setInputData] = useState(null);
  const [error, setError] = useState(null);

  const handlePredictionSuccess = (predictionResult) => {
    setResult(predictionResult);
    setError(null);
    // Scroll to result
    setTimeout(() => {
      document.getElementById('result-section').scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleError = (errorMessage) => {
    setError(errorMessage);
    setResult(null);
  };

  const handleInputChange = (data) => {
    setInputData(data);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 flex items-center justify-center mb-2">
            <span className="mr-3">🔮</span>
            Make a Prediction
          </h1>
          <p className="text-lg text-gray-600">
            Adjust the parameters below and click submit to get AI-powered predictions for your farm
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="max-w-2xl mx-auto mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            <div className="flex items-center">
              <span className="mr-2">❌</span>
              <span>{error}</span>
            </div>
          </div>
        )}

        {/* Input Form */}
        <div className="mb-12">
          <InputForm 
            onPredictionSuccess={handlePredictionSuccess}
            onError={handleError}
          />
        </div>

        {/* Results Section */}
        {result && (
          <div id="result-section" className="space-y-8">
            <ResultCard result={result} />
            <Dashboard inputData={inputData} />
          </div>
        )}

        {/* History Table */}
        <HistoryTable />
      </div>
    </div>
  );
};

export default Predict;
