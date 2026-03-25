import React from 'react';
import { Clock } from 'lucide-react';

const EmployeeCard = ({ employee, onClick }) => {
  return (
    <div 
      className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer relative overflow-hidden group"
      onClick={onClick}
    >
      <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-800">{employee.name}</h3>
          <p className="text-sm text-gray-500 font-medium">ID: {employee.id}</p>
        </div>
        <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
          <Clock size={20} />
        </div>
      </div>
      
      <div className="pt-3 border-t border-gray-100 flex justify-between items-center text-sm">
        <span className="text-gray-600">Total Weekly Hours</span>
        <span className="font-bold text-gray-900 bg-gray-100 px-2 py-1 rounded">
          {employee.totalHours || 0}h
        </span>
      </div>
    </div>
  );
};

export default EmployeeCard;
