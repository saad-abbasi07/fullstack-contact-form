import React from 'react';

export default function TableRecord({ recordList }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse border border-gray-400">
        <thead>
          <tr className="bg-gray-300">
            <th className="border border-gray-400 px-4 py-2">#</th>
            <th className="border border-gray-400 px-4 py-2">Name</th>
            <th className="border border-gray-400 px-4 py-2">Email</th>
            <th className="border border-gray-400 px-4 py-2">Message</th>
          </tr>
        </thead>
        <tbody>
          {recordList.length > 0 ? (
            recordList.map((record, index) => (
              <tr key={record._id} className="bg-white hover:bg-gray-100">
                <td className="border border-gray-400 px-4 py-2">{index + 1}</td>
                <td className="border border-gray-400 px-4 py-2">{record.name}</td>
                <td className="border border-gray-400 px-4 py-2">{record.email}</td>
                <td className="border border-gray-400 px-4 py-2">{record.message}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center py-4">No records found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
