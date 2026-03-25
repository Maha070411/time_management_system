// Mock Users
export const users = [
  {
    id: 'M1',
    name: 'Sarah Connor',
    email: 'manager@test.com',
    password: 'password123',
    role: 'Manager',
  },
  {
    id: 'E1',
    name: 'John Doe',
    email: 'john@test.com',
    password: 'password123',
    role: 'Employee',
    managerId: 'M1',
    managerName: 'Sarah Connor'
  },
  {
    id: 'E2',
    name: 'Jane Smith',
    email: 'jane@test.com',
    password: 'password123',
    role: 'Employee',
    managerId: 'M1',
    managerName: 'Sarah Connor'
  },
  {
    id: 'E3',
    name: 'Bob Builder',
    email: 'bob@test.com',
    password: 'password123',
    role: 'Employee',
    managerId: 'M2', // different manager
    managerName: 'Tony Stark'
  }
];

// Initialize Local Storage with default data if empty
export const initializeData = () => {
  if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify(users));
  }
  if (!localStorage.getItem('timesheets')) {
    localStorage.setItem('timesheets', JSON.stringify([]));
  }
};

// Timesheet Service Functions
export const getTimesheets = () => {
  return JSON.parse(localStorage.getItem('timesheets')) || [];
};

export const saveTimesheet = (timesheet) => {
  const timesheets = getTimesheets();
  const existingIndex = timesheets.findIndex(t => t.id === timesheet.id);
  
  if (existingIndex >= 0) {
    timesheets[existingIndex] = timesheet;
  } else {
    // Generate new ID
    timesheet.id = 'TS' + Date.now();
    timesheet.dateSubmitted = new Date().toISOString();
    timesheets.push(timesheet);
  }
  
  localStorage.setItem('timesheets', JSON.stringify(timesheets));
  return timesheet;
};

export const getEmployeeTimesheets = (employeeId) => {
  return getTimesheets().filter(t => t.employeeId === employeeId);
};

export const getManagerTimesheets = (managerId) => {
  // Find all employees for this manager
  const localUsers = JSON.parse(localStorage.getItem('users')) || [];
  const teamMembers = localUsers.filter(u => u.managerId === managerId);
  const teamIds = teamMembers.map(u => u.id);
  
  return getTimesheets().filter(t => teamIds.includes(t.employeeId));
};

export const updateTimesheetStatus = (timesheetId, status) => {
  const timesheets = getTimesheets();
  const timesheet = timesheets.find(t => t.id === timesheetId);
  if (timesheet) {
    timesheet.status = status;
    localStorage.setItem('timesheets', JSON.stringify(timesheets));
  }
};

export const getTeamMembers = (managerId) => {
  const localUsers = JSON.parse(localStorage.getItem('users')) || [];
  return localUsers.filter(u => u.managerId === managerId);
};
