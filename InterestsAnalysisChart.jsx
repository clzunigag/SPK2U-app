import React from 'react';
import PropTypes from 'prop-types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const InterestsAnalysisChart = ({ data }) => {
  return (
    <div className="bg-card border border-border rounded-card p-6 shadow-card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-heading font-semibold text-foreground">
          Análisis de Intereses
        </h3>
      </div>
      
      <div className="w-full h-80" aria-label="Gráfico de análisis de intereses de usuarios">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={data} 
            layout="horizontal"
            margin={{ top: 20, right: 30, left: 80, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis 
              type="number"
              stroke="#64748B"
              fontSize={12}
            />
            <YAxis 
              type="category"
              dataKey="interest" 
              stroke="#64748B"
              fontSize={12}
              width={70}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
            />
            <Legend />
            <Bar 
              dataKey="count" 
              fill="#059669" 
              name="Usuarios Interesados"
              radius={[0, 4, 4, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

InterestsAnalysisChart.propTypes = {
  data: PropTypes?.arrayOf(
    PropTypes?.shape({
      interest: PropTypes?.string?.isRequired,
      count: PropTypes?.number?.isRequired
    })
  )?.isRequired
};

export default InterestsAnalysisChart;