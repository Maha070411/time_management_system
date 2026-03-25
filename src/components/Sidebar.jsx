import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, FileText, CheckSquare, Download } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  
  const employeeLinks = [
    { name: 'Dashboard', icon: Home, path: '/employee-dashboard' },
  ];
  
  const managerLinks = [
    { name: 'Dashboard', icon: Home, path: '/manager-dashboard' },
  ];

  const links = user?.role === 'Manager' ? managerLinks : employeeLinks;

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-gray-600 bg-opacity-75 z-20 lg:hidden"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar container */}
      <aside className={`
        fixed inset-y-0 left-0 bg-white w-64 border-r border-gray-200 z-30
        transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:inset-auto
        ${isOpen ? 'translate-x-0 mt-16' : '-translate-x-full mt-16 lg:mt-0'}
      `}>
        <div className="flex flex-col h-full bg-white text-gray-800">
          <div className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) => 
                  `flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive 
                      ? 'bg-indigo-50 text-indigo-700 shadow-sm border border-indigo-100' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`
                }
              >
                <link.icon size={20} className="text-gray-500" />
                <span>{link.name}</span>
              </NavLink>
            ))}
            
            {/* Download App/Reports generic button based on role */}
            <div className="mt-8 pt-4 border-t border-gray-100">
              <span className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Reports
              </span>
              <button 
                className="w-full flex items-center space-x-3 px-4 py-3 mt-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                onClick={() => {
                  window.open('https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', '_blank');
                }}
              >
                <Download size={20} className="text-gray-500" />
                <span>Download {user?.role === 'Manager' ? 'Team Report' : 'My Report'}</span>
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
