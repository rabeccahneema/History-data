'use client'
import React from 'react';
import useFetchHistory from '@/app/hooks/useFetchHistory';

export default function HistoryData() {
  const { history, loading, error } = useFetchHistory();
  console.log('History items:', history);

  return (
    <div className="history-table-container p-6 bg-white rounded shadow-md max-w-4xl mx-auto">
      {loading && <div className="text-center text-gray-500">Loading history data...</div>}
      {error && <div className="text-center text-red-600">{error}</div>}

      <table className="min-w-full border-collapse table-fixed">
        <thead>
          <tr className="bg-yellow-600 text-white text-left">
            <th className="p-3 border border-yellow-700 min-w-[150px]">Date</th>
            <th className="p-3 border border-yellow-700 min-w-[150px]">Temperature</th>
            <th className="p-3 border border-yellow-700 min-w-[150px]">Humidity</th>
          </tr>
        </thead>
        <tbody>
          {history && history.length > 0 ? (
            history.map((item, index) => (
              <tr
                key={index}
                className={index % 2 === 0 ? 'bg-yellow-50' : 'bg-white'}
              >
                <td className="p-3 border border-yellow-200">{item.timestamp ? new Date(item.timestamp).toLocaleDateString():'N/A'}</td>
                <td className="p-3 border border-yellow-200">{item.temperature}°C</td>
                <td className="p-3 border border-yellow-200">{item.humidity}%</td>
              </tr>
            ))
          ) : (
            <tr>
              <td className="text-center p-4 text-gray-500">No history data available</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
