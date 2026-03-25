import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { saveTimesheet, getEmployeeTimesheets } from '../utils/mockData';
import { Clock, Calendar, Check, AlertCircle } from 'lucide-react';

const getWeekData = () => {
  const today = new Date();
  const currentDay = today.getDay();
  const diff = today.getDate() - currentDay + (currentDay === 0 ? -6 : 1);
  const monday = new Date(today);
  monday.setDate(diff);
  monday.setHours(0,0,0,0);
  
  const actualToday = new Date();
  actualToday.setHours(0,0,0,0);
  
  const week = [];
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  
  for (let i = 0; i < 5; i++) {
      const date = new Date(monday);
      date.setDate(monday.getDate() + i);
      const isToday = date.getTime() === actualToday.getTime();
      week.push({ 
          day: days[i], 
          dateStr: date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }),
          isToday,
          checkIn: '', 
          checkOut: '', 
          hours: 0 
      });
  }
  return week;
};

const TimesheetForm = ({ onSuccess }) => {
  const { user } = useAuth();
  const [weekData, setWeekData] = useState(() => getWeekData());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  
  // Calculate hours whenever checkin/checkout changes
  const calculateHours = (inTime, outTime) => {
    if (!inTime || !outTime) return 0;
    
    const [inH, inM] = inTime.split(':').map(Number);
    const [outH, outM] = outTime.split(':').map(Number);
    
    let hours = outH - inH + (outM - inM) / 60;
    
    // Check-out on next day logic loosely (if out is less than in, assume next day)
    if (hours < 0) {
      hours += 24;
    }
    
    return Number(Math.max(0, hours).toFixed(2));
  };

  const handleTimeChange = (index, field, value) => {
    const updatedWeek = [...weekData];
    updatedWeek[index][field] = value;
    
    const inTime = updatedWeek[index].checkIn;
    const outTime = updatedWeek[index].checkOut;
    
    // Validate bounds
    const hrs = calculateHours(inTime, outTime);
    if (hrs > 9) {
      setError(`Warning: ${updatedWeek[index].day} exceeds 9 hours. Please adjust.`);
    } else {
      setError('');
    }
    
    updatedWeek[index].hours = hrs;
    setWeekData(updatedWeek);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Clean and validate
    let hasEntries = false;
    let isValid = true;
    
    for (const day of weekData) {
      if ((day.checkIn && !day.checkOut) || (!day.checkIn && day.checkOut)) {
        setError(`Incomplete data for ${day.day}. Provide both times or leave empty.`);
        isValid = false;
        break;
      }
      if (day.hours > 9) {
        setError(`${day.day} exceeds max 9 working hours limit!`);
        isValid = false;
        break;
      }
      if (day.hours > 0) hasEntries = true;
    }
    
    if (!hasEntries) {
      setError("Please fill at least one day.");
      isValid = false;
    }
    
    if (!isValid) {
      setIsSubmitting(false);
      return;
    }
    
    const totalHours = weekData.reduce((acc, curr) => acc + curr.hours, 0);

    const timesheetEntry = {
      employeeId: user.id,
      employeeName: user.name,
      managerId: user.managerId,
      status: 'Pending',
      totalHours,
      weekData: weekData, // Save all days to show Absent records
      createdAt: new Date().toISOString()
    };
    
    saveTimesheet(timesheetEntry);
    
    setTimeout(() => {
      setWeekData(getWeekData());
      setIsSubmitting(false);
      if (onSuccess) onSuccess();
    }, 500);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
        <h3 className="text-lg font-bold text-gray-800 flex items-center">
          <Calendar className="mr-2 h-5 w-5 text-indigo-600" />
          Current Week Timesheet
        </h3>
        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
          Mon - Fri
        </span>
      </div>
      
      <div className="p-6">
        {error && (
          <div className="flex items-center bg-red-50 p-3 mb-4 rounded-md border-l-4 border-red-500">
            <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
            <span className="text-sm font-medium text-red-700">{error}</span>
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            {weekData.map((day, index) => (
              <div key={day.day} className="flex flex-col sm:flex-row items-center bg-gray-50 p-3 rounded-lg border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-full sm:w-1/3 mb-2 sm:mb-0 flex flex-col">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-gray-700">{day.day}</span>
                    {day.isToday && <span className="text-[10px] text-green-700 bg-green-100 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Today</span>}
                  </div>
                  <span className="text-xs text-gray-500 font-medium">{day.dateStr}</span>
                </div>
                
                <div className="flex w-full sm:w-2/3 justify-between items-center space-x-2">
                  <div className="flex-1">
                    <label className="sr-only">Check-in</label>
                    <input 
                      type="time" 
                      value={day.checkIn}
                      onChange={(e) => handleTimeChange(index, 'checkIn', e.target.value)}
                      disabled={!day.isToday}
                      className={`w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${!day.isToday ? 'bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200' : 'bg-white'}`}
                    />
                  </div>
                  <span className="text-gray-400">to</span>
                  <div className="flex-1">
                    <label className="sr-only">Check-out</label>
                    <input 
                      type="time" 
                      value={day.checkOut}
                      onChange={(e) => handleTimeChange(index, 'checkOut', e.target.value)}
                      disabled={!day.isToday}
                      className={`w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${!day.isToday ? 'bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200' : 'bg-white'}`}
                    />
                  </div>
                  <div className="w-20 text-right flex flex-col items-end">
                    <span className={`font-bold inline-block px-2 py-1 rounded text-sm ${day.hours > 9 ? 'bg-amber-100 text-amber-800' : 'bg-gray-100 text-gray-800'}`}>
                      {day.hours}h
                    </span>
                    {day.hours > 0 || (day.checkIn && day.checkOut) ? (
                      <span className="text-[10px] text-green-700 bg-green-100 px-1.5 py-0.5 mt-1 rounded font-bold uppercase tracking-wider">Present</span>
                    ) : (
                      <span className="text-[10px] text-red-700 bg-red-100 px-1.5 py-0.5 mt-1 rounded font-bold uppercase tracking-wider">Absent</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 flex justify-between items-center pt-4 border-t border-gray-100">
            <div className="text-gray-600 font-medium">
              Total Week Hours: <span className="text-indigo-700 font-bold text-lg ml-1">{weekData.reduce((acc, curr) => acc + curr.hours, 0).toFixed(2)}h</span>
            </div>
            <button
              type="submit"
              disabled={isSubmitting || !!error}
              className={`flex items-center px-6 py-2.5 rounded-lg text-sm font-bold text-white shadow-sm transition-all
                ${isSubmitting || !!error 
                  ? 'bg-indigo-400 cursor-not-allowed' 
                  : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-md transform hover:-translate-y-0.5'
                }`}
            >
              {isSubmitting ? 'Submitting...' : (
                <>
                  <Check className="mr-2 h-4 w-4" /> Submit Timesheet
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TimesheetForm;
