import React from 'react';
import EmployeeCard from './EmployeeCard';

const TeamList = ({ teamMembers, onSelectEmployee }) => {
  if (!teamMembers || teamMembers.length === 0) {
    return (
      <div className="text-center py-12 px-4 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
        <h3 className="text-lg font-medium text-gray-900 mb-1">No Team Members Found</h3>
        <p className="text-gray-500">You currently don't have any employees assigned to you.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {teamMembers.map((employee) => (
        <EmployeeCard 
          key={employee.id} 
          employee={employee} 
          onClick={() => onSelectEmployee(employee)}
        />
      ))}
    </div>
  );
};

export default TeamList;
