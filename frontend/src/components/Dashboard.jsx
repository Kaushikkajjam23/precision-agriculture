import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const Dashboard = ({ inputData }) => {
  if (!inputData) return null;

  // Data for bar chart
  const chartData = [
    {
      name: 'Soil Moisture',
      value: inputData.soil_moisture,
      percentage: ((inputData.soil_moisture - 20) / 60) * 100,
    },
    {
      name: 'Temperature',
      value: inputData.temperature,
      percentage: ((inputData.temperature - 15) / 30) * 100,
    },
    {
      name: 'Rainfall',
      value: inputData.rainfall,
      percentage: ((inputData.rainfall - 50) / 350) * 100,
    },
    {
      name: 'Fertilizer',
      value: inputData.fertilizer,
      percentage: ((inputData.fertilizer - 20) / 100) * 100,
    },
  ];

  // Gauge data (soil moisture)
  const soilMoisturePercentage = ((inputData.soil_moisture - 20) / 60) * 100;
  const gaugeData = [
    { name: 'Used', value: soilMoisturePercentage },
    { name: 'Remaining', value: 100 - soilMoisturePercentage },
  ];

  const getGaugeColor = (percentage) => {
    if (percentage < 30) return '#ef4444'; // red
    if (percentage < 60) return '#eab308'; // yellow
    return '#22c55e'; // green
  };

  const COLORS = ['#16a34a', '#e5e7eb'];

  return (
    <div className="mt-8 bg-white rounded-lg shadow-lg p-8">
      <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
        <span className="mr-2">📈</span>
        Input Parameters Visualization
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Bar Chart */}
        <div className="bg-gray-50 rounded-lg p-4">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="percentage" fill="#16a34a" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Soil Moisture Gauge */}
        <div className="bg-gray-50 rounded-lg p-4 flex flex-col items-center justify-center">
          <h4 className="text-lg font-semibold text-gray-700 mb-4">Soil Moisture Gauge</h4>
          <div className="relative w-32 h-32">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={gaugeData}
                  cx="50%"
                  cy="50%"
                  startAngle={180}
                  endAngle={0}
                  innerRadius={60}
                  outerRadius={80}
                  dataKey="value"
                >
                  <Cell fill={getGaugeColor(soilMoisturePercentage)} />
                  <Cell fill="#e5e7eb" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <p className="text-3xl font-bold text-gray-800">{inputData.soil_moisture}%</p>
              </div>
            </div>
          </div>
          <p className="text-gray-600 text-sm mt-4 text-center">
            {soilMoisturePercentage < 30 && '🔴 Low - Increase irrigation'}
            {soilMoisturePercentage >= 30 && soilMoisturePercentage < 60 && '🟡 Medium - Moderate irrigation'}
            {soilMoisturePercentage >= 60 && '🟢 Optimal - Maintain current level'}
          </p>
        </div>
      </div>

      {/* Parameter Details */}
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
          <p className="text-gray-600 text-sm">Soil Moisture</p>
          <p className="text-2xl font-bold text-blue-600">{inputData.soil_moisture}%</p>
        </div>
        <div className="bg-orange-50 rounded-lg p-4 border-l-4 border-orange-500">
          <p className="text-gray-600 text-sm">Temperature</p>
          <p className="text-2xl font-bold text-orange-600">{inputData.temperature}°C</p>
        </div>
        <div className="bg-cyan-50 rounded-lg p-4 border-l-4 border-cyan-500">
          <p className="text-gray-600 text-sm">Rainfall</p>
          <p className="text-2xl font-bold text-cyan-600">{inputData.rainfall}mm</p>
        </div>
        <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
          <p className="text-gray-600 text-sm">Fertilizer</p>
          <p className="text-2xl font-bold text-green-600">{inputData.fertilizer}kg</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
