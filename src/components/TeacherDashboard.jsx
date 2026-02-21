import React, { useState, useEffect } from 'react';
import '../styles/TeacherDashboard.css';

const TeacherDashboard = ({ userData, userRole, onLogout }) => {
  const [selectedModule, setSelectedModule] = useState('dashboard');
  const [currentDate, setCurrentDate] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [editingMaterial, setEditingMaterial] = useState(null);
  const [viewingMaterial, setViewingMaterial] = useState(null);
  const [showCreateAssignment, setShowCreateAssignment] = useState(false);
  const [showMessage, setShowMessage] = useState({ show: false, text: '', type: '' });

  // New Assignment state
  const [newAssignment, setNewAssignment] = useState({
    title: '',
    class: '',
    dueDate: '',
    totalPoints: 100,
    description: '',
    instructions: '',
    resources: ['']
  });

  // Attendance state
  const [attendanceData, setAttendanceData] = useState({
    selectedClass: '',
    selectedDate: new Date().toISOString().split('T')[0],
    students: []
  });

  // Grade state
  const [gradeData, setGradeData] = useState({
    selectedClass: '',
    selectedAssignment: '',
    scores: {}
  });

  useEffect(() => {
    const date = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    setCurrentDate(date.toLocaleDateString('en-US', options));
  }, []);

  const getLogo = () => {
    return '👨‍🏫 TeacherPortal';
  };

  const modules = [
    { id: 'dashboard', name: 'Dashboard', icon: '📊' },
    { id: 'classes', name: 'My Classes', icon: '📚' },
    { id: 'students', name: 'Students', icon: '👥' },
    { id: 'assignments', name: 'Assignments', icon: '📝' },
    { id: 'attendance', name: 'Attendance', icon: '📋' },
    { id: 'grades', name: 'Grade Book', icon: '📈' },
    { id: 'materials', name: 'Materials', icon: '📁' },
    { id: 'schedule', name: 'Schedule', icon: '📅' }
  ];

  // Teacher's Classes Data
  const myClasses = [
    {
      id: 1,
      name: 'Object Oriented Programming',
      code: 'CS201',
      students: 45,
      schedule: 'Mon/Wed 10:00 AM - 11:30 AM',
      room: 'Hall 301',
      progress: 75,
      pendingGrading: 15,
      attendance: '85%',
      nextTopic: 'Polymorphism',
      materials: 12,
      assignments: 3
    },
    {
      id: 2,
      name: 'Database Systems',
      code: 'CS301',
      students: 38,
      schedule: 'Tue/Thu 2:00 PM - 3:30 PM',
      room: 'Lab 204',
      progress: 60,
      pendingGrading: 8,
      attendance: '92%',
      nextTopic: 'SQL Joins',
      materials: 8,
      assignments: 2
    },
    {
      id: 3,
      name: 'Data Structures',
      code: 'CS202',
      students: 42,
      schedule: 'Mon/Wed/Fri 1:00 PM - 2:00 PM',
      room: 'Hall 105',
      progress: 45,
      pendingGrading: 22,
      attendance: '78%',
      nextTopic: 'Trees',
      materials: 15,
      assignments: 4
    },
    {
      id: 4,
      name: 'Web Development',
      code: 'CS401',
      students: 35,
      schedule: 'Tue/Thu 4:00 PM - 5:30 PM',
      room: 'Lab 101',
      progress: 30,
      pendingGrading: 5,
      attendance: '95%',
      nextTopic: 'React Hooks',
      materials: 10,
      assignments: 2
    }
  ];

  // Student List Data
  const studentList = [
    { id: 1, name: 'John Smith', rollNo: 'CS001', class: 'CS201', attendance: '85%', grade: 'A-', email: 'john@student.com', parent: 'Robert Smith', phone: '555-0101' },
    { id: 2, name: 'Emma Wilson', rollNo: 'CS002', class: 'CS201', attendance: '92%', grade: 'A', email: 'emma@student.com', parent: 'Sarah Wilson', phone: '555-0102' },
    { id: 3, name: 'Michael Brown', rollNo: 'CS003', class: 'CS301', attendance: '78%', grade: 'B+', email: 'michael@student.com', parent: 'David Brown', phone: '555-0103' },
    { id: 4, name: 'Sarah Davis', rollNo: 'CS004', class: 'CS301', attendance: '88%', grade: 'B', email: 'sarah@student.com', parent: 'Lisa Davis', phone: '555-0104' },
    { id: 5, name: 'James Johnson', rollNo: 'CS005', class: 'CS202', attendance: '95%', grade: 'A-', email: 'james@student.com', parent: 'Mark Johnson', phone: '555-0105' },
    { id: 6, name: 'Lisa Anderson', rollNo: 'CS006', class: 'CS202', attendance: '82%', grade: 'B+', email: 'lisa@student.com', parent: 'Karen Anderson', phone: '555-0106' },
    { id: 7, name: 'David Martinez', rollNo: 'CS007', class: 'CS401', attendance: '90%', grade: 'A', email: 'david@student.com', parent: 'Carlos Martinez', phone: '555-0107' },
    { id: 8, name: 'Jennifer Lee', rollNo: 'CS008', class: 'CS401', attendance: '87%', grade: 'A-', email: 'jennifer@student.com', parent: 'Steven Lee', phone: '555-0108' },
    { id: 9, name: 'Robert Taylor', rollNo: 'CS009', class: 'CS201', attendance: '79%', grade: 'B', email: 'robert@student.com', parent: 'Patricia Taylor', phone: '555-0109' },
    { id: 10, name: 'Maria Garcia', rollNo: 'CS010', class: 'CS301', attendance: '94%', grade: 'A', email: 'maria@student.com', parent: 'Jose Garcia', phone: '555-0110' }
  ];

  // Filter students based on class and search term
  const filteredStudents = studentList.filter(student => {
    const matchesClass = selectedClass ? student.class === selectedClass : true;
    const matchesSearch = searchTerm ? 
      student.rollNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase())
    : true;
    return matchesClass && matchesSearch;
  });

  // Assignments Data
  const [assignments, setAssignments] = useState([
    { 
      id: 1, 
      title: 'Polymorphism Exercise', 
      class: 'CS201', 
      dueDate: '2024-02-15', 
      submissions: 32, 
      total: 45, 
      status: 'Active',
      description: 'Create a program demonstrating polymorphism using method overriding and overloading in Java.',
      totalPoints: 100,
      instructions: '1. Create a base class Shape\n2. Create derived classes Circle, Rectangle, Triangle\n3. Override area() method\n4. Submit .java files',
      resources: ['Shape.java template', 'Sample output'],
      submittedStudents: [
        { name: 'John Smith', rollNo: 'CS001', submittedDate: '2024-02-14', score: null },
        { name: 'Emma Wilson', rollNo: 'CS002', submittedDate: '2024-02-14', score: null },
        { name: 'Robert Taylor', rollNo: 'CS009', submittedDate: '2024-02-15', score: null }
      ]
    },
    { 
      id: 2, 
      title: 'SQL Practice', 
      class: 'CS301', 
      dueDate: '2024-02-18', 
      submissions: 28, 
      total: 38, 
      status: 'Active',
      description: 'Write SQL queries for the given database schema.',
      totalPoints: 50,
      instructions: 'Download the database schema and write queries for 10 given problems.',
      resources: ['schema.sql', 'questions.pdf'],
      submittedStudents: [
        { name: 'Michael Brown', rollNo: 'CS003', submittedDate: '2024-02-17', score: null },
        { name: 'Sarah Davis', rollNo: 'CS004', submittedDate: '2024-02-16', score: null }
      ]
    },
    { 
      id: 3, 
      title: 'Tree Implementation', 
      class: 'CS202', 
      dueDate: '2024-02-20', 
      submissions: 20, 
      total: 42, 
      status: 'Active',
      description: 'Implement binary tree traversal algorithms.',
      totalPoints: 75,
      instructions: 'Implement inorder, preorder, and postorder traversal.',
      resources: ['Tree interface', 'Test cases'],
      submittedStudents: [
        { name: 'James Johnson', rollNo: 'CS005', submittedDate: '2024-02-19', score: null }
      ]
    },
    { 
      id: 4, 
      title: 'React Project', 
      class: 'CS401', 
      dueDate: '2024-02-25', 
      submissions: 15, 
      total: 35, 
      status: 'Active',
      description: 'Build a todo list application using React hooks.',
      totalPoints: 100,
      instructions: 'Use functional components and hooks. Implement add, delete, and edit features.',
      resources: ['Project requirements', 'UI mockup'],
      submittedStudents: [
        { name: 'David Martinez', rollNo: 'CS007', submittedDate: '2024-02-23', score: null },
        { name: 'Jennifer Lee', rollNo: 'CS008', submittedDate: '2024-02-24', score: null }
      ]
    },
    { 
      id: 5, 
      title: 'Inheritance Quiz', 
      class: 'CS201', 
      dueDate: '2024-02-10', 
      submissions: 45, 
      total: 45, 
      status: 'Grading',
      description: 'Quiz on inheritance concepts in OOP.',
      totalPoints: 20,
      instructions: 'Multiple choice questions on inheritance types and concepts.',
      resources: ['Quiz questions'],
      submittedStudents: [
        { name: 'John Smith', rollNo: 'CS001', submittedDate: '2024-02-09', score: 18 },
        { name: 'Emma Wilson', rollNo: 'CS002', submittedDate: '2024-02-09', score: 19 },
        { name: 'Robert Taylor', rollNo: 'CS009', submittedDate: '2024-02-10', score: 17 }
      ]
    }
  ]);

  // Materials Data
  const [materials, setMaterials] = useState([
    { id: 1, title: 'OOP Chapter 5 - Polymorphism', class: 'CS201', type: 'PDF', size: '2.5 MB', uploaded: '2024-02-01', description: 'Complete chapter on polymorphism with examples', downloads: 32, content: 'PDF content preview...' },
    { id: 2, title: 'SQL Joins Presentation', class: 'CS301', type: 'PPT', size: '1.8 MB', uploaded: '2024-02-02', description: 'Visual guide to SQL joins with diagrams', downloads: 28, content: 'PPT content preview...' },
    { id: 3, title: 'Tree Algorithms Notes', class: 'CS202', type: 'PDF', size: '3.1 MB', uploaded: '2024-02-03', description: 'Comprehensive notes on tree algorithms', downloads: 45, content: 'PDF content preview...' },
    { id: 4, title: 'React Hooks Video Tutorial', class: 'CS401', type: 'MP4', size: '15 MB', uploaded: '2024-02-04', description: 'Video tutorial on React hooks with examples', downloads: 52, content: 'Video player would be here...' },
    { id: 5, title: 'Inheritance Examples', class: 'CS201', type: 'PDF', size: '1.2 MB', uploaded: '2024-02-05', description: 'Examples of inheritance in OOP', downloads: 28, content: 'PDF content preview...' }
  ]);

  // Schedule Data
  const schedule = [
    { day: 'Monday', classes: [
      { time: '10:00 AM - 11:30 AM', class: 'CS201 - OOP', room: 'Hall 301' },
      { time: '1:00 PM - 2:00 PM', class: 'CS202 - Data Structures', room: 'Hall 105' }
    ]},
    { day: 'Tuesday', classes: [
      { time: '2:00 PM - 3:30 PM', class: 'CS301 - Database', room: 'Lab 204' },
      { time: '4:00 PM - 5:30 PM', class: 'CS401 - Web Dev', room: 'Lab 101' }
    ]},
    { day: 'Wednesday', classes: [
      { time: '10:00 AM - 11:30 AM', class: 'CS201 - OOP', room: 'Hall 301' },
      { time: '1:00 PM - 2:00 PM', class: 'CS202 - Data Structures', room: 'Hall 105' }
    ]},
    { day: 'Thursday', classes: [
      { time: '2:00 PM - 3:30 PM', class: 'CS301 - Database', room: 'Lab 204' },
      { time: '4:00 PM - 5:30 PM', class: 'CS401 - Web Dev', room: 'Lab 101' }
    ]},
    { day: 'Friday', classes: [
      { time: '1:00 PM - 2:00 PM', class: 'CS202 - Data Structures', room: 'Hall 105' }
    ]}
  ];

  // ========== HELPER FUNCTIONS ==========

  const showSuccessMessage = (text) => {
    setShowMessage({ show: true, text, type: 'success' });
    setTimeout(() => {
      setShowMessage({ show: false, text: '', type: '' });
    }, 3000);
  };

  const handleCloseModal = () => {
    setSelectedStudent(null);
    setSelectedAssignment(null);
    setSelectedMaterial(null);
    setEditingMaterial(null);
    setViewingMaterial(null);
    setShowCreateAssignment(false);
  };

  const handleContactStudent = (email) => {
    window.location.href = `mailto:${email}`;
  };

  // ========== ASSIGNMENT FUNCTIONS ==========

  const handleViewAssignment = (assignment) => {
    setSelectedAssignment(assignment);
  };

  const handleGradeAssignment = (assignment) => {
    setSelectedAssignment(assignment);
  };

  const handleEditAssignment = (assignment) => {
    setSelectedAssignment(assignment);
  };

  const handleCreateAssignment = () => {
    setShowCreateAssignment(true);
  };

  const handleNewAssignmentChange = (e) => {
    setNewAssignment({
      ...newAssignment,
      [e.target.name]: e.target.value
    });
  };

  const handleResourceChange = (index, value) => {
    const updatedResources = [...newAssignment.resources];
    updatedResources[index] = value;
    setNewAssignment({
      ...newAssignment,
      resources: updatedResources
    });
  };

  const addResourceField = () => {
    setNewAssignment({
      ...newAssignment,
      resources: [...newAssignment.resources, '']
    });
  };

  const removeResourceField = (index) => {
    const updatedResources = newAssignment.resources.filter((_, i) => i !== index);
    setNewAssignment({
      ...newAssignment,
      resources: updatedResources
    });
  };

  const handleSaveNewAssignment = () => {
    const newId = assignments.length + 1;
    const assignmentToAdd = {
      id: newId,
      ...newAssignment,
      submissions: 0,
      total: 0,
      status: 'Active',
      submittedStudents: []
    };
    setAssignments([...assignments, assignmentToAdd]);
    showSuccessMessage('✅ New assignment created successfully!');
    setShowCreateAssignment(false);
    setNewAssignment({
      title: '',
      class: '',
      dueDate: '',
      totalPoints: 100,
      description: '',
      instructions: '',
      resources: ['']
    });
  };

  // ========== ATTENDANCE FUNCTIONS ==========

  const handleClassChange = (e) => {
    const selectedClass = e.target.value;
    const classStudents = studentList.filter(s => s.class === selectedClass);
    setAttendanceData({
      ...attendanceData,
      selectedClass: selectedClass,
      students: classStudents.map(s => ({ ...s, status: 'Present' }))
    });
  };

  const handleDateChange = (e) => {
    setAttendanceData({
      ...attendanceData,
      selectedDate: e.target.value
    });
  };

  const handleMarkAllPresent = () => {
    const updatedStudents = attendanceData.students.map(student => ({
      ...student,
      status: 'Present'
    }));
    setAttendanceData({
      ...attendanceData,
      students: updatedStudents
    });
    showSuccessMessage('✅ All students marked as Present!');
  };

  const handleAttendanceChange = (studentId, status) => {
    const updatedStudents = attendanceData.students.map(student =>
      student.id === studentId ? { ...student, status } : student
    );
    setAttendanceData({
      ...attendanceData,
      students: updatedStudents
    });
  };

  const handleSaveAttendance = () => {
    showSuccessMessage('✅ Attendance saved successfully!');
  };

  // ========== GRADE FUNCTIONS ==========

  const handleGradeClassChange = (e) => {
    setGradeData({
      ...gradeData,
      selectedClass: e.target.value
    });
  };

  const handleGradeAssignmentChange = (e) => {
    setGradeData({
      ...gradeData,
      selectedAssignment: e.target.value
    });
  };

  const handleScoreChange = (studentId, value) => {
    setGradeData({
      ...gradeData,
      scores: {
        ...gradeData.scores,
        [studentId]: value
      }
    });
  };

  const handleSaveGrade = (studentId) => {
    showSuccessMessage(`✅ Grade saved for student!`);
  };

  const handleExportGrades = () => {
    showSuccessMessage('📊 Grades exported successfully!');
  };

  // ========== MATERIAL FUNCTIONS ==========

  const handleViewMaterial = (material) => {
    setViewingMaterial(material);
  };

  const handleDownloadMaterial = (material) => {
    showSuccessMessage(`📥 Downloading ${material.title}...`);
  };

  const handleEditMaterial = (material) => {
    setEditingMaterial({ ...material });
  };

  const handleMaterialChange = (e) => {
    setEditingMaterial({
      ...editingMaterial,
      [e.target.name]: e.target.value
    });
  };

  const handleSaveMaterialEdit = () => {
    const updatedMaterials = materials.map(m => 
      m.id === editingMaterial.id ? editingMaterial : m
    );
    setMaterials(updatedMaterials);
    showSuccessMessage('✅ Material updated successfully!');
    setEditingMaterial(null);
  };

  const handleViewStudent = (student) => {
    setSelectedStudent(student);
  };

  const renderContent = () => {
    switch(selectedModule) {
      case 'dashboard':
        return (
          <div className="teacher-dashboard-content">
            <div className="welcome-section">
              <h1>Welcome back, Prof. {userData?.username || 'Smith'}!</h1>
              <p>Here's your teaching overview for today</p>
            </div>

            <div className="teacher-stats-grid">
              <div className="stat-card">
                <div className="stat-icon">📚</div>
                <div className="stat-info">
                  <h3>My Classes</h3>
                  <p className="stat-value">{myClasses.length}</p>
                  <span className="stat-label">Active this semester</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">👥</div>
                <div className="stat-info">
                  <h3>Total Students</h3>
                  <p className="stat-value">160</p>
                  <span className="stat-label">Across all classes</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">📝</div>
                <div className="stat-info">
                  <h3>To Grade</h3>
                  <p className="stat-value">50</p>
                  <span className="stat-label">Pending assignments</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">📊</div>
                <div className="stat-info">
                  <h3>Today's Classes</h3>
                  <p className="stat-value">3</p>
                  <span className="stat-label">Scheduled</span>
                </div>
              </div>
            </div>

            <div className="today-schedule">
              <h2>Today's Schedule</h2>
              <div className="schedule-list">
                <div className="schedule-item">
                  <span className="time">10:00 AM - 11:30 AM</span>
                  <span className="class-name">Object Oriented Programming (CS201)</span>
                  <span className="room">Hall 301</span>
                  <button className="action-btn">Start Class</button>
                </div>
                <div className="schedule-item">
                  <span className="time">1:00 PM - 2:00 PM</span>
                  <span className="class-name">Data Structures (CS202)</span>
                  <span className="room">Hall 105</span>
                  <button className="action-btn">Start Class</button>
                </div>
                <div className="schedule-item">
                  <span className="time">4:00 PM - 5:30 PM</span>
                  <span className="class-name">Web Development (CS401)</span>
                  <span className="room">Lab 101</span>
                  <button className="action-btn">Start Class</button>
                </div>
              </div>
            </div>

            <div className="quick-modules">
              <h2>Quick Actions</h2>
              <div className="action-buttons">
                <button className="action-card" onClick={() => setSelectedModule('attendance')}>
                  <span className="action-icon">📋</span>
                  <span className="action-text">Mark Attendance</span>
                </button>
                <button className="action-card" onClick={() => setSelectedModule('assignments')}>
                  <span className="action-icon">📝</span>
                  <span className="action-text">Create Assignment</span>
                </button>
                <button className="action-card" onClick={() => setSelectedModule('grades')}>
                  <span className="action-icon">📊</span>
                  <span className="action-text">Enter Grades</span>
                </button>
                <button className="action-card" onClick={() => setSelectedModule('materials')}>
                  <span className="action-icon">📁</span>
                  <span className="action-text">Upload Material</span>
                </button>
              </div>
            </div>

            <div className="pending-tasks">
              <h2>Pending Tasks</h2>
              <div className="tasks-list">
                <div className="task-item">
                  <div className="task-info">
                    <h4>Grade OOP Assignments</h4>
                    <p>15 submissions pending</p>
                  </div>
                  <span className="priority high">High</span>
                  <button className="grade-btn" onClick={() => setSelectedModule('grades')}>Grade Now</button>
                </div>
                <div className="task-item">
                  <div className="task-info">
                    <h4>Grade Database Lab Reports</h4>
                    <p>8 submissions pending</p>
                  </div>
                  <span className="priority medium">Medium</span>
                  <button className="grade-btn" onClick={() => setSelectedModule('grades')}>Grade Now</button>
                </div>
                <div className="task-item">
                  <div className="task-info">
                    <h4>Prepare Web Dev Lecture</h4>
                    <p>Due tomorrow</p>
                  </div>
                  <span className="priority high">High</span>
                  <button className="grade-btn" onClick={() => setSelectedModule('materials')}>Prepare</button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'assignments':
        return (
          <div className="module-content">
            <div className="module-header">
              <h2>Assignments</h2>
              <button className="create-btn" onClick={handleCreateAssignment}>+ Create New Assignment</button>
            </div>
            
            <div className="assignments-grid">
              {assignments.map((assignment) => (
                <div key={assignment.id} className="assignment-card">
                  <h3>{assignment.title}</h3>
                  <div className="assignment-details">
                    <p><strong>{assignment.class}</strong></p>
                    <p>Due: {assignment.dueDate}</p>
                    <p>Submissions: {assignment.submissions}/{assignment.total}</p>
                  </div>
                  <div className="assignment-actions">
                    <button 
                      className="assignment-btn"
                      onClick={() => handleViewAssignment(assignment)}
                    >
                      View
                    </button>
                    <button 
                      className="assignment-btn"
                      onClick={() => handleGradeAssignment(assignment)}
                    >
                      Grade
                    </button>
                    <button 
                      className="assignment-btn"
                      onClick={() => handleEditAssignment(assignment)}
                    >
                      Edit
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Create Assignment Modal */}
            {showCreateAssignment && (
              <div className="modal-overlay" onClick={handleCloseModal}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                  <div className="modal-header">
                    <h3>Create New Assignment</h3>
                    <button className="close-modal" onClick={handleCloseModal}>×</button>
                  </div>
                  <div className="modal-body">
                    <div className="form-group">
                      <label>Assignment Title</label>
                      <input 
                        type="text" 
                        name="title"
                        value={newAssignment.title}
                        onChange={handleNewAssignmentChange}
                        placeholder="Enter assignment title"
                      />
                    </div>

                    <div className="form-group">
                      <label>Class</label>
                      <select 
                        name="class"
                        value={newAssignment.class}
                        onChange={handleNewAssignmentChange}
                      >
                        <option value="">Select Class</option>
                        <option value="CS201">CS201 - OOP</option>
                        <option value="CS301">CS301 - Database</option>
                        <option value="CS202">CS202 - Data Structures</option>
                        <option value="CS401">CS401 - Web Dev</option>
                      </select>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Due Date</label>
                        <input 
                          type="date" 
                          name="dueDate"
                          value={newAssignment.dueDate}
                          onChange={handleNewAssignmentChange}
                        />
                      </div>
                      <div className="form-group">
                        <label>Total Points</label>
                        <input 
                          type="number" 
                          name="totalPoints"
                          value={newAssignment.totalPoints}
                          onChange={handleNewAssignmentChange}
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Description</label>
                      <textarea 
                        name="description"
                        value={newAssignment.description}
                        onChange={handleNewAssignmentChange}
                        rows="3"
                        placeholder="Enter assignment description"
                      />
                    </div>

                    <div className="form-group">
                      <label>Instructions</label>
                      <textarea 
                        name="instructions"
                        value={newAssignment.instructions}
                        onChange={handleNewAssignmentChange}
                        rows="4"
                        placeholder="Enter detailed instructions"
                      />
                    </div>

                    <div className="form-group">
                      <label>Resources</label>
                      {newAssignment.resources.map((resource, index) => (
                        <div key={index} className="resource-input-group">
                          <input 
                            type="text"
                            value={resource}
                            onChange={(e) => handleResourceChange(index, e.target.value)}
                            placeholder="Resource name/link"
                          />
                          {newAssignment.resources.length > 1 && (
                            <button 
                              className="remove-resource-btn"
                              onClick={() => removeResourceField(index)}
                            >
                              ✕
                            </button>
                          )}
                        </div>
                      ))}
                      <button 
                        className="add-resource-btn"
                        onClick={addResourceField}
                      >
                        + Add Resource
                      </button>
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button className="modal-btn" onClick={handleCloseModal}>Cancel</button>
                    <button 
                      className="modal-btn primary"
                      onClick={handleSaveNewAssignment}
                    >
                      Create Assignment
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Assignment Detail Modal */}
            {selectedAssignment && (
              <div className="modal-overlay" onClick={handleCloseModal}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                  <div className="modal-header">
                    <h3>Assignment Details</h3>
                    <button className="close-modal" onClick={handleCloseModal}>×</button>
                  </div>
                  <div className="modal-body">
                    <h2>{selectedAssignment.title}</h2>
                    <div className="assignment-meta">
                      <p><strong>Class:</strong> {selectedAssignment.class}</p>
                      <p><strong>Due Date:</strong> {selectedAssignment.dueDate}</p>
                      <p><strong>Total Points:</strong> {selectedAssignment.totalPoints}</p>
                      <p><strong>Submissions:</strong> {selectedAssignment.submissions}/{selectedAssignment.total}</p>
                    </div>
                    <div className="assignment-description">
                      <h4>Description</h4>
                      <p>{selectedAssignment.description}</p>
                    </div>
                    <div className="assignment-instructions">
                      <h4>Instructions</h4>
                      <pre>{selectedAssignment.instructions}</pre>
                    </div>
                    <div className="assignment-resources">
                      <h4>Resources</h4>
                      <ul>
                        {selectedAssignment.resources.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button className="modal-btn" onClick={handleCloseModal}>Close</button>
                    <button className="modal-btn primary">Download All</button>
                    <button className="modal-btn secondary">Edit</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      case 'attendance':
        return (
          <div className="module-content">
            <h2>Mark Attendance</h2>
            <div className="attendance-controls">
              <select 
                className="class-select"
                value={attendanceData.selectedClass}
                onChange={handleClassChange}
              >
                <option value="">Select Class</option>
                {myClasses.map(cls => (
                  <option key={cls.id} value={cls.code}>{cls.name} ({cls.code})</option>
                ))}
              </select>
              <input 
                type="date" 
                className="date-picker" 
                value={attendanceData.selectedDate}
                onChange={handleDateChange}
              />
              <button 
                className="mark-all-btn"
                onClick={handleMarkAllPresent}
              >
                Mark All Present
              </button>
            </div>

            {attendanceData.selectedClass && (
              <>
                <div className="attendance-table-container">
                  <table className="attendance-table">
                    <thead>
                      <tr>
                        <th>Roll No</th>
                        <th>Student Name</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {attendanceData.students.map((student) => (
                        <tr key={student.id}>
                          <td>{student.rollNo}</td>
                          <td>{student.name}</td>
                          <td>
                            <span className={`attendance-status ${student.status.toLowerCase()}`}>
                              {student.status}
                            </span>
                          </td>
                          <td>
                            <select 
                              className="status-select"
                              value={student.status}
                              onChange={(e) => handleAttendanceChange(student.id, e.target.value)}
                            >
                              <option>Present</option>
                              <option>Absent</option>
                              <option>Late</option>
                              <option>Excused</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <button 
                  className="save-attendance-btn"
                  onClick={handleSaveAttendance}
                >
                  Save Attendance
                </button>
              </>
            )}
          </div>
        );

      case 'grades':
        return (
          <div className="module-content">
            <h2>Grade Book</h2>
            <div className="grade-controls">
              <select 
                className="grade-select"
                value={gradeData.selectedClass}
                onChange={handleGradeClassChange}
              >
                <option value="">Select Class</option>
                {myClasses.map(cls => (
                  <option key={cls.id} value={cls.code}>{cls.name} ({cls.code})</option>
                ))}
              </select>
              <select 
                className="grade-select"
                value={gradeData.selectedAssignment}
                onChange={handleGradeAssignmentChange}
              >
                <option value="">Select Assignment</option>
                {assignments
                  .filter(a => !gradeData.selectedClass || a.class === gradeData.selectedClass)
                  .map(a => (
                    <option key={a.id} value={a.title}>{a.title}</option>
                  ))
                }
              </select>
              <button 
                className="export-btn"
                onClick={handleExportGrades}
              >
                Export Grades
              </button>
            </div>

            {gradeData.selectedClass && gradeData.selectedAssignment && (
              <div className="grade-table-container">
                <table className="grade-table">
                  <thead>
                    <tr>
                      <th>Roll No</th>
                      <th>Student Name</th>
                      <th>Assignment</th>
                      <th>Score</th>
                      <th>Total</th>
                      <th>Grade</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {studentList
                      .filter(s => s.class === gradeData.selectedClass)
                      .map((student) => {
                        const assignment = assignments.find(a => a.title === gradeData.selectedAssignment);
                        return (
                          <tr key={student.id}>
                            <td>{student.rollNo}</td>
                            <td>{student.name}</td>
                            <td>{gradeData.selectedAssignment}</td>
                            <td>
                              <input 
                                type="number" 
                                className="score-input" 
                                value={gradeData.scores[student.id] || ''}
                                onChange={(e) => handleScoreChange(student.id, e.target.value)}
                              />
                            </td>
                            <td>{assignment?.totalPoints || 100}</td>
                            <td>
                              {gradeData.scores[student.id] ? (
                                parseInt(gradeData.scores[student.id]) >= 90 ? 'A' :
                                parseInt(gradeData.scores[student.id]) >= 80 ? 'B' :
                                parseInt(gradeData.scores[student.id]) >= 70 ? 'C' :
                                parseInt(gradeData.scores[student.id]) >= 60 ? 'D' : 'F'
                              ) : '-'}
                            </td>
                            <td>
                              <button 
                                className="save-btn"
                                onClick={() => handleSaveGrade(student.id)}
                              >
                                Save
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        );

      case 'materials':
        return (
          <div className="module-content">
            <div className="module-header">
              <h2>Teaching Materials</h2>
              <button className="upload-btn">+ Upload New Material</button>
            </div>
            
            <div className="materials-grid">
              {materials.map((material) => (
                <div key={material.id} className="material-card">
                  <h3>{material.title}</h3>
                  <div className="material-details">
                    <p><strong>{material.class}</strong></p>
                    <p>{material.type} • {material.size} • {material.uploaded}</p>
                  </div>
                  <div className="material-actions">
                    <button 
                      className="material-btn"
                      onClick={() => handleDownloadMaterial(material)}
                    >
                      Download
                    </button>
                    <button 
                      className="material-btn"
                      onClick={() => handleViewMaterial(material)}
                    >
                      View
                    </button>
                    <button 
                      className="material-btn"
                      onClick={() => handleEditMaterial(material)}
                    >
                      Edit
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* View Material Modal */}
            {viewingMaterial && (
              <div className="modal-overlay" onClick={handleCloseModal}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                  <div className="modal-header">
                    <h3>View Material</h3>
                    <button className="close-modal" onClick={handleCloseModal}>×</button>
                  </div>
                  <div className="modal-body">
                    <h2>{viewingMaterial.title}</h2>
                    <p><strong>Class:</strong> {viewingMaterial.class}</p>
                    <p><strong>Type:</strong> {viewingMaterial.type}</p>
                    <p><strong>Size:</strong> {viewingMaterial.size}</p>
                    <p><strong>Uploaded:</strong> {viewingMaterial.uploaded}</p>
                    <p><strong>Description:</strong> {viewingMaterial.description}</p>
                    <div className="material-preview">
                      <h4>Preview</h4>
                      <div className="preview-box">
                        {viewingMaterial.type === 'PDF' && '📄 PDF Preview'}
                        {viewingMaterial.type === 'PPT' && '📊 PPT Preview'}
                        {viewingMaterial.type === 'MP4' && '🎥 Video Player'}
                      </div>
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button className="modal-btn" onClick={handleCloseModal}>Close</button>
                    <button 
                      className="modal-btn primary"
                      onClick={() => handleDownloadMaterial(viewingMaterial)}
                    >
                      Download
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Edit Material Modal */}
            {editingMaterial && (
              <div className="modal-overlay" onClick={handleCloseModal}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                  <div className="modal-header">
                    <h3>Edit Material</h3>
                    <button className="close-modal" onClick={handleCloseModal}>×</button>
                  </div>
                  <div className="modal-body">
                    <div className="form-group">
                      <label>Title</label>
                      <input 
                        type="text"
                        name="title"
                        value={editingMaterial.title}
                        onChange={handleMaterialChange}
                      />
                    </div>
                    <div className="form-group">
                      <label>Class</label>
                      <select 
                        name="class"
                        value={editingMaterial.class}
                        onChange={handleMaterialChange}
                      >
                        <option value="CS201">CS201 - OOP</option>
                        <option value="CS301">CS301 - Database</option>
                        <option value="CS202">CS202 - Data Structures</option>
                        <option value="CS401">CS401 - Web Dev</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Type</label>
                      <select 
                        name="type"
                        value={editingMaterial.type}
                        onChange={handleMaterialChange}
                      >
                        <option value="PDF">PDF</option>
                        <option value="PPT">PPT</option>
                        <option value="MP4">MP4</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Description</label>
                      <textarea 
                        name="description"
                        value={editingMaterial.description}
                        onChange={handleMaterialChange}
                        rows="4"
                      />
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button className="modal-btn" onClick={handleCloseModal}>Cancel</button>
                    <button 
                      className="modal-btn primary"
                      onClick={handleSaveMaterialEdit}
                    >
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      case 'students':
        return (
          <div className="module-content">
            <h2>Student List</h2>
            <div className="student-filters">
              <select 
                className="filter-select"
                value={selectedClass}
                onChange={(e) => {
                  setSelectedClass(e.target.value);
                  setSearchTerm('');
                }}
              >
                <option value="">All Classes</option>
                <option value="CS201">CS201 - OOP</option>
                <option value="CS301">CS301 - Database</option>
                <option value="CS202">CS202 - Data Structures</option>
                <option value="CS401">CS401 - Web Dev</option>
              </select>
              <input 
                type="text" 
                placeholder="Search by Roll No, Name, or Email..." 
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="students-table-container">
              <table className="students-table">
                <thead>
                  <tr>
                    <th>Roll No</th>
                    <th>Name</th>
                    <th>Class</th>
                    <th>Attendance</th>
                    <th>Grade</th>
                    <th>Email</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td>{student.rollNo}</td>
                      <td>{student.name}</td>
                      <td>{student.class}</td>
                      <td>{student.attendance}</td>
                      <td>{student.grade}</td>
                      <td>{student.email}</td>
                      <td>
                        <button onClick={() => handleViewStudent(student)}>View</button>
                        <button onClick={() => handleContactStudent(student.email)}>Contact</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'classes':
        return (
          <div className="module-content">
            <h2>My Classes</h2>
            <div className="classes-grid">
              {myClasses.map((cls) => (
                <div key={cls.id} className="class-card">
                  <h3>{cls.name}</h3>
                  <p>Code: {cls.code}</p>
                  <p>Students: {cls.students}</p>
                  <p>Schedule: {cls.schedule}</p>
                  <p>Room: {cls.room}</p>
                  <p>Progress: {cls.progress}%</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'schedule':
        return (
          <div className="module-content">
            <h2>Teaching Schedule</h2>
            <div className="schedule-calendar">
              {schedule.map((day, index) => (
                <div key={index} className="schedule-day">
                  <h3>{day.day}</h3>
                  {day.classes.map((cls, idx) => (
                    <div key={idx} className="schedule-class">
                      <p>{cls.time}</p>
                      <p>{cls.class}</p>
                      <p>{cls.room}</p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return <div>Module not found</div>;
    }
  };

  return (
    <div className="teacher-dashboard">
      <button className="logout-btn" onClick={onLogout}>Logout</button>
      
      {showMessage.show && (
        <div className={`success-message ${showMessage.type}`}>
          {showMessage.text}
        </div>
      )}
      
      <div className="dashboard-container">
        <div className="teacher-sidebar">
          <div className="sidebar-header">
            <div className="logo-container">
              <span className="logo-icon">👨‍🏫</span>
              <span className="logo-text">{getLogo()}</span>
            </div>
            <div className="date-display">
              <span className="date-icon">📅</span>
              <span className="date-text">{currentDate}</span>
            </div>
          </div>
          
          <nav className="teacher-nav">
            {modules.map((module) => (
              <div
                key={module.id}
                className={`nav-item ${selectedModule === module.id ? 'active' : ''}`}
                onClick={() => setSelectedModule(module.id)}
              >
                <span className="nav-icon">{module.icon}</span>
                <span className="nav-label">{module.name}</span>
              </div>
            ))}
          </nav>

          <div className="sidebar-footer">
            <div className="teacher-info">
              <span className="teacher-avatar">👨‍🏫</span>
              <div className="teacher-details">
                <span className="teacher-name">Prof. {userData?.username || 'Smith'}</span>
                <span className="teacher-role">Computer Science</span>
              </div>
            </div>
          </div>
        </div>

        <div className="teacher-main-content">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;