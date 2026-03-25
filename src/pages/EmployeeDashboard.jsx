import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import TimesheetForm from '../components/TimesheetForm';
import TimesheetChart from '../components/TimesheetChart';
import { useAuth } from '../context/AuthContext';
import { getEmployeeTimesheets } from '../utils/mockData';
import { Briefcase, MapPin, BadgeInfo, Bell } from 'lucide-react';

const EmployeeDashboard = () => {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [timesheets, setTimesheets] = useState([]);

  const loadData = () => {
    if (user) {
      setTimesheets(getEmployeeTimesheets(user.id));
    }
  };

  useEffect(() => {
    loadData();
  }, [user]);

  // Aggregate stats across all timesheets
  const totalApprovedHours = timesheets
    .filter(ts => ts.status === 'Approved')
    .reduce((acc, curr) => acc + curr.totalHours, 0);

  const pendingTimesheets = timesheets.filter(ts => ts.status === 'Pending').length;

  return (
    <>
      <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex flex-1 overflow-hidden bg-gray-50">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        
        <main className="flex-1 lg:pl-64 flex flex-col pt-16 lg:pt-0 overflow-y-auto">
          <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
            
            {/* Header section with Stats */}
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-8 gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                  Welcome to your Dashboard, {user?.name.split(' ')[0]}!
                </h1>
                <p className="mt-2 text-gray-600 flex items-center">
                  <Briefcase className="w-4 h-4 mr-2" /> Employee ID: {user?.id}
                  <span className="mx-3 text-gray-300">|</span>
                  <MapPin className="w-4 h-4 mr-2" /> Manager: {user?.managerName}
                </p>
              </div>
              
              <div className="flex gap-4">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
                  <div className="bg-green-100 p-3 rounded-lg text-green-600">
                    <CheckSquare size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Approved Hours</p>
                    <p className="text-2xl font-bold text-gray-900">{totalApprovedHours.toFixed(1)}</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
                  <div className="bg-amber-100 p-3 rounded-lg text-amber-600">
                    <Bell size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Pending Approvals</p>
                    <p className="text-2xl font-bold text-gray-900">{pendingTimesheets}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              
              {/* Left Column: Form & History */}
              <div className="xl:col-span-2 space-y-8">
                <section>
                  <h2 className="text-xl font-bold text-gray-800 mb-4 px-1">Log Week Hours</h2>
                  <TimesheetForm onSuccess={loadData} />
                </section>
                
                <section>
                  <h2 className="text-xl font-bold text-gray-800 mb-4 px-1 flex justify-between items-end">
                    <span>Recent Submissions</span>
                    <span className="text-sm font-medium text-indigo-600 hover:text-indigo-800 cursor-pointer">View All</span>
                  </h2>
                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    {timesheets.length === 0 ? (
                      <div className="text-center py-8">
                        <BadgeInfo className="mx-auto h-12 w-12 text-gray-300 mb-3" />
                        <p className="text-gray-500">No recent timesheets submitted.</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {timesheets.slice(-4).reverse().map((ts, i) => (
                          <div key={ts.id || i} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border border-gray-50">
                            <div>
                              <p className="font-semibold text-gray-800">Week of {new Date(ts.createdAt).toLocaleDateString()}</p>
                              <p className="text-sm text-gray-500 mt-1">{ts.totalHours} hours total</p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-xs font-bold border
                              ${ts.status === 'Approved' ? 'bg-green-100 text-green-800 border-green-200' : 
                                ts.status === 'Rejected' ? 'bg-red-100 text-red-800 border-red-200' : 
                                'bg-amber-100 text-amber-800 border-amber-200'}`}
                            >
                              {ts.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </section>
              </div>

              {/* Right Column: Chart */}
              <div className="xl:col-span-1 space-y-8">
                <section>
                  <h2 className="text-xl font-bold text-gray-800 mb-4 px-1">Latest Week Analytics</h2>
                  {timesheets.length > 0 ? (
                    <TimesheetChart data={[timesheets[timesheets.length - 1]]} />
                  ) : (
                    <div className="h-64 flex flex-col items-center justify-center text-gray-500 bg-white shadow-sm rounded-xl border border-gray-100">
                      <BarChart className="h-10 w-10 text-gray-300 mb-2" />
                      <p className="text-sm font-medium">No data to display yet.</p>
                    </div>
                  )}
                </section>
              </div>
              
            </div>
            
          </div>
        </main>
      </div>
    </>
  );
};

// Fix missing imports internally
import { CheckSquare, BarChart } from 'lucide-react';

export default EmployeeDashboard;
