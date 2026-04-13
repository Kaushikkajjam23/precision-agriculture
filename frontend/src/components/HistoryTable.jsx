import React, { useEffect, useState } from 'react';
import { getPredictionHistory } from '../api';

const HistoryTable = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchHistory();
    const interval = setInterval(fetchHistory, 5000); // Refresh every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchHistory = async () => {
    try {
      const data = await getPredictionHistory();
      setHistory(data.predictions || []);
      setError(null);
    } catch (err) {
      setError('Failed to load prediction history');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getRiskBadgeColor = (riskLevel) => {
    switch (riskLevel) {
      case 'low':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'high':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 mt-8">
      <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
        <span className="mr-2">📋</span>
        Prediction History (Last 10)
      </h3>

      {loading ? (
        <div className="text-center py-8">
          <svg className="animate-spin h-10 w-10 mx-auto text-primary-green" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <p className="text-gray-600 mt-2">Loading history...</p>
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      ) : history.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No predictions made yet. Make your first prediction above!</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-100 border-b-2 border-gray-300">
                <th className="px-4 py-3 text-left font-semibold text-gray-700">#</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Soil Moisture</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Temp</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Rainfall</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Fertilizer</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Crop Yield</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Water Req.</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Risk Level</th>
              </tr>
            </thead>
            <tbody>
              {history.map((entry, index) => (
                <tr key={index} className="border-b border-gray-200 hover:bg-gray-50 transition">
                  <td className="px-4 py-3 text-gray-600 font-semibold">{index + 1}</td>
                  <td className="px-4 py-3 text-gray-600">{entry.soil_moisture}%</td>
                  <td className="px-4 py-3 text-gray-600">{entry.temperature}°C</td>
                  <td className="px-4 py-3 text-gray-600">{entry.rainfall}mm</td>
                  <td className="px-4 py-3 text-gray-600">{entry.fertilizer}kg</td>
                  <td className="px-4 py-3 text-gray-600 font-semibold text-primary-green">
                    {entry.crop_yield} tons/ha
                  </td>
                  <td className="px-4 py-3 text-gray-600 font-semibold text-light-green">
                    {entry.water_requirement} L/day
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getRiskBadgeColor(entry.risk_level)}`}>
                      {entry.risk_level.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default HistoryTable;
