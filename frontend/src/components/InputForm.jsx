import React, { useState } from 'react';
import { predictYieldAndWater } from '../api';

const InputForm = ({ onPredictionSuccess, onError }) => {
  const [formData, setFormData] = useState({
    soil_moisture: 45,
    temperature: 28,
    rainfall: 180,
    fertilizer: 60,
  });
  const [loading, setLoading] = useState(false);

  const handleSliderChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: parseFloat(value),
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: parseFloat(value) || 0,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await predictYieldAndWater(formData);
      onPredictionSuccess(result);
      console.log('Prediction successful:', result);
    } catch (error) {
      onError(error.response?.data?.detail || 'Failed to make prediction. Please try again.');
      console.error('Prediction error:', error);
    } finally {
      setLoading(false);
    }
  };

  const InputSlider = ({ label, name, min, max, step, value, icon }) => (
    <div className="space-y-2">
      <label className="flex items-center text-gray-700 font-semibold">
        <span className="mr-2">{icon}</span>
        {label}: <span className="text-primary-green ml-2">{value}</span>
      </label>
      <input
        type="range"
        name={name}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={handleSliderChange}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-green"
      />
      <div className="flex justify-between text-xs text-gray-500">
        <span>{min}</span>
        <span>{max}</span>
      </div>
      <input
        type="number"
        name={name}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={handleInputChange}
        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
      />
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
        <span className="mr-2">📊</span>
        Enter Agricultural Parameters
      </h2>

      <div className="space-y-6">
        <InputSlider
          label="Soil Moisture"
          name="soil_moisture"
          min={20}
          max={80}
          step={1}
          value={formData.soil_moisture}
          icon="🌍"
        />

        <InputSlider
          label="Temperature"
          name="temperature"
          min={15}
          max={45}
          step={0.5}
          value={formData.temperature}
          icon="🌡️"
        />

        <InputSlider
          label="Rainfall"
          name="rainfall"
          min={50}
          max={400}
          step={5}
          value={formData.rainfall}
          icon="🌧️"
        />

        <InputSlider
          label="Fertilizer Used"
          name="fertilizer"
          min={20}
          max={120}
          step={1}
          value={formData.fertilizer}
          icon="🌱"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full mt-8 bg-gradient-to-r from-primary-green to-light-green text-white font-bold py-3 px-4 rounded-lg hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Making Prediction...
          </span>
        ) : (
          'Predict Yield & Water Requirement'
        )}
      </button>
    </form>
  );
};

export default InputForm;
