import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import TeamList from '../components/TeamList';
import ApprovalList from '../components/ApprovalList';
import TimesheetForm from '../components/TimesheetForm';
import { useAuth } from '../context/AuthContext';
import { getManagerTimesheets, getTeamMembers } from '../utils/mockData';
import { Users, FileText, CheckCircle, Activity, Briefcase } from 'lucide-react';

const ManagerDashboard = () => {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [teamTimesheets, setTeamTimesheets] = useState([]);
  const [teamMembers, setTeamMembers] = useState([]);
  const [activeTab, setActiveTab] = useState('timesheets');

  const loadData = () => {
    if (user) {
      setTeamTimesheets(getManagerTimesheets(user.id).reverse());
      setTeamMembers(getTeamMembers(user.id));
    }
  };

  useEffect(() => {
    loadData();
  }, [user]);

  const pendingCount = teamTimesheets.filter(t => t.status === 'Pending').length;
  const approvedCount = teamTimesheets.filter(t => t.status === 'Approved').length;

  return (
    <>
      <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex flex-1 overflow-hidden bg-gray-50">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        
        <main className="flex-1 lg:pl-64 flex flex-col pt-16 lg:pt-0 overflow-y-auto">
          <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
            
            {/* Header section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Manager Overview</h1>
                <p className="mt-2 text-gray-600 flex items-center">
                  <Briefcase className="w-4 h-4 mr-2" /> Manager ID: {user?.id}
                </p>
              </div>
            </div>

            {/* Manager Stats Widgets */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex items-center group hover:border-indigo-200 transition-colors">
                <div className="bg-indigo-50 p-4 rounded-full text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Users size={28} />
                </div>
                <div className="ml-5">
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Team Size</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{teamMembers.length}</p>
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex items-center group hover:border-amber-200 transition-colors">
                <div className="bg-amber-50 p-4 rounded-full text-amber-500 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                  <FileText size={28} />
                </div>
                <div className="ml-5">
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Pending Action</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{pendingCount}</p>
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex items-center group hover:border-green-200 transition-colors">
                <div className="bg-green-50 p-4 rounded-full text-green-500 group-hover:bg-green-500 group-hover:text-white transition-colors">
                  <CheckCircle size={28} />
                </div>
                <div className="ml-5">
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Approved</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{approvedCount}</p>
                </div>
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="border-b border-gray-200 mb-6">
              <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                <button
                  onClick={() => setActiveTab('timesheets')}
                  className={`
                    whitespace-nowrap flex items-center py-4 px-1 border-b-2 font-medium text-sm transition-colors
                    ${activeTab === 'timesheets' 
                      ? 'border-indigo-500 text-indigo-600' 
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }
                  `}
                >
                  <FileText className="mr-2 h-5 w-5" />
                  Team Timesheets
                </button>
                <button
                  onClick={() => setActiveTab('team')}
                  className={`
                    whitespace-nowrap flex items-center py-4 px-1 border-b-2 font-medium text-sm transition-colors
                    ${activeTab === 'team' 
                      ? 'border-indigo-500 text-indigo-600' 
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }
                  `}
                >
                  <Users className="mr-2 h-5 w-5" />
                  My Team Members
                </button>
                <button
                  onClick={() => setActiveTab('personal')}
                  className={`
                    whitespace-nowrap flex items-center py-4 px-1 border-b-2 font-medium text-sm transition-colors
                    ${activeTab === 'personal' 
                      ? 'border-indigo-500 text-indigo-600' 
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }
                  `}
                >
                  <Activity className="mr-2 h-5 w-5" />
                  My Timesheet Logs
                </button>
              </nav>
            </div>

            {/* Tab Content */}
            <div className="mt-4">
              {activeTab === 'timesheets' && (
                <div className="animate-fade-in-up">
                  <h2 className="text-xl font-bold text-gray-800 mb-4 px-1">Pending Approvals & History</h2>
                  {teamTimesheets.length > 0 ? (
                    <ApprovalList timesheets={teamTimesheets} onStatusUpdate={loadData} />
                  ) : (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center text-gray-500 flex flex-col items-center">
                        <CheckCircle className="h-16 w-16 text-green-200 mb-4" />
                        <p className="text-lg font-medium text-gray-900">All caught up!</p>
                        <p className="mt-2 text-sm">There are no timesheets submitted by your team matching the filter.</p>
                    </div>
                  )}
                </div>
              )}
              
              {activeTab === 'team' && (
                <div className="animate-fade-in-up">
                  <h2 className="text-xl font-bold text-gray-800 mb-4 px-1">Direct Reports</h2>
                  <TeamList teamMembers={teamMembers} onSelectEmployee={(emp) => console.log('Selected', emp)} />
                </div>
              )}

              {activeTab === 'personal' && (
                <div className="animate-fade-in-up max-w-3xl">
                  <h2 className="text-xl font-bold text-gray-800 mb-4 px-1">Log Your Own Hours</h2>
                  <TimesheetForm onSuccess={loadData} />
                </div>
              )}
            </div>

          </div>
        </main>
      </div>
    </>
  );
};

export default ManagerDashboard;
