import React from 'react';

const ResultCard = ({ result }) => {
  if (!result) return null;

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'low':
        return 'bg-green-100 border-green-500 text-green-700';
      case 'medium':
        return 'bg-yellow-100 border-yellow-500 text-yellow-700';
      case 'high':
        return 'bg-red-100 border-red-500 text-red-700';
      default:
        return 'bg-gray-100 border-gray-500 text-gray-700';
    }
  };

  const getRiskBadgeColor = (riskLevel) => {
    switch (riskLevel) {
      case 'low':
        return 'bg-green-500';
      case 'medium':
        return 'bg-yellow-500';
      case 'high':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="mt-8 space-y-6">
      {/* Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Crop Yield Card */}
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-primary-green">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-gray-600 text-sm font-semibold uppercase">Crop Yield</h3>
              <p className="text-4xl font-bold text-primary-green mt-2">
                {result.crop_yield}
              </p>
              <p className="text-gray-500 text-sm mt-1">tons/hectare</p>
            </div>
            <span className="text-5xl">🌾</span>
          </div>
        </div>

        {/* Water Requirement Card */}
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-light-green">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-gray-600 text-sm font-semibold uppercase">Water Requirement</h3>
              <p className="text-4xl font-bold text-light-green mt-2">
                {result.water_requirement}
              </p>
              <p className="text-gray-500 text-sm mt-1">liters/day</p>
            </div>
            <span className="text-5xl">💧</span>
          </div>
        </div>
      </div>

      {/* Recommendation Section */}
      <div className={`rounded-lg border-2 p-4 ${getRiskColor(result.risk_level)}`}>
        <div className="flex items-start space-x-3">
          <span className="text-2xl">📋</span>
          <div className="flex-1">
            <h4 className="font-semibold mb-2">Recommendation</h4>
            <p className="text-sm">{result.recommendation}</p>
          </div>
        </div>
      </div>

      {/* Risk Level Badge */}
      <div className="flex justify-center">
        <span className={`${getRiskBadgeColor(result.risk_level)} text-white px-6 py-2 rounded-full font-semibold uppercase text-sm shadow-md`}>
          Risk Level: {result.risk_level}
        </span>
      </div>
    </div>
  );
};

export default ResultCard;
