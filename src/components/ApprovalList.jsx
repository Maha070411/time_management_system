import React from 'react';
import { updateTimesheetStatus } from '../utils/mockData';
import { CheckCircle, XCircle, Clock } from 'lucide-react';

const ApprovalList = ({ timesheets, onStatusUpdate }) => {
  
  const handleApprove = (id) => {
    updateTimesheetStatus(id, 'Approved');
    if (onStatusUpdate) onStatusUpdate();
  };

  const handleReject = (id) => {
    updateTimesheetStatus(id, 'Rejected');
    if (onStatusUpdate) onStatusUpdate();
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Approved': return 'bg-green-100 text-green-800 border-green-200';
      case 'Rejected': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-amber-100 text-amber-800 border-amber-200';
    }
  };

  if (!timesheets || timesheets.length === 0) {
    return (
      <div className="text-center py-12 px-4 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
        <Clock className="mx-auto h-12 w-12 text-gray-400 mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-1">No Timesheets Pending</h3>
        <p className="text-gray-500">All caught up! There are no timesheets awaiting your approval.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <ul className="divide-y divide-gray-100 line-clamp-2">
        {timesheets.map((ts) => (
          <li key={ts.id} className="p-6 hover:bg-gray-50 transition-colors">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-1">
                  <h4 className="text-sm font-bold text-gray-900">{ts.employeeName}</h4>
                  <span className="text-sm text-gray-500">#{ts.employeeId}</span>
                  <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium border ${getStatusColor(ts.status)}`}>
                    {ts.status}
                  </span>
                </div>
                
                <div className="flex gap-4 mt-2">
                  <p className="text-sm text-gray-600 bg-white border border-gray-200 px-3 py-1 rounded-md shadow-sm">
                    <span className="font-semibold text-gray-900">{ts.totalHours}</span> Total Hours
                  </p>
                  <p className="text-xs text-gray-400 mt-2">
                    Submitted: {new Date(ts.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {ts.status === 'Pending' && (
                <div className="flex space-x-3 mt-4 md:mt-0">
                  <button
                    onClick={() => handleReject(ts.id)}
                    className="flex items-center px-4 py-2 border border-red-200 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg text-sm font-medium transition-colors"
                  >
                    <XCircle size={16} className="mr-2" />
                    Reject
                  </button>
                  <button
                    onClick={() => handleApprove(ts.id)}
                    className="flex items-center px-4 py-2 border border-transparent text-white bg-green-500 hover:bg-green-600 rounded-lg text-sm font-medium shadow-sm transition-colors"
                  >
                    <CheckCircle size={16} className="mr-2" />
                    Approve
                  </button>
                </div>
              )}
            </div>
            
            {/* Expanded view for daily logs */}
            {ts.weekData && ts.weekData.length > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-100">
                <h5 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Daily Logs</h5>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {ts.weekData.map(day => (
                    <div key={day.day} className={`p-2 rounded-md border text-center ${day.hours > 0 ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-xs font-bold text-gray-800">{day.day.substring(0,3)}</span>
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider ${day.hours > 0 ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
                          {day.hours > 0 ? 'Present' : 'Absent'}
                        </span>
                      </div>
                      <div className="text-xs text-gray-600 font-medium">{day.checkIn || '--:--'} to {day.checkOut || '--:--'}</div>
                      <div className={`text-sm font-bold mt-1 ${day.hours > 0 ? 'text-green-700' : 'text-red-600'}`}>
                        {day.hours}h
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ApprovalList;
