import React, { useState, useEffect } from 'react';
import '../styles/StudentDashboard.css';

const StudentDashboard = ({ userData, userRole, onLogout }) => {
  const [selectedModule, setSelectedModule] = useState('dashboard');
  const [currentDate, setCurrentDate] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedNotice, setSelectedNotice] = useState(null);

  useEffect(() => {
    const date = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    setCurrentDate(date.toLocaleDateString('en-US', options));
  }, []);

  const getLogo = () => {
    switch(userRole) {
      case 'student':
        return '🎓 StudentPortal';
      case 'teacher':
        return '👨‍🏫 TeacherPortal';
      case 'analytics':
        return '📊 AnalyticsHub';
      case 'kids':
        return '🧸 KidsZone';
      default:
        return 'yourLOGO™';
    }
  };

  const modules = [
    { id: 'dashboard', name: 'Dashboard', icon: '📊' },
    { id: 'payment', name: 'Payment Info', icon: '💰' },
    { id: 'registration', name: 'Registration', icon: '📝' },
    { id: 'courses', name: 'Courses', icon: '📚' },
    { id: 'drop-semester', name: 'Drop Semester', icon: '❌' },
    { id: 'result', name: 'Result', icon: '📈' },
    { id: 'notice', name: 'Notice', icon: '📢' },
    { id: 'analytics', name: 'Analytics', icon: '📉' }
  ];

  const [registeredCourses, setRegisteredCourses] = useState([
    { id: 1, name: 'Object oriented programming', code: 'CS201', credits: 3, instructor: 'Arepalli Gopi', schedule: 'Mon/Wed 10:00 AM', status: 'Registered' },
    { id: 2, name: 'Database Systems', code: 'CS301', credits: 4, instructor: 'Deppak', schedule: 'Tue/Thu 2:00 PM', status: 'Registered' }
  ]);

  const [availableCourses, setAvailableCourses] = useState([
    { id: 3, name: 'Artificial Intelligence', code: 'CS501', credits: 4, instructor: 'Surya Kiran', seats: 45, schedule: 'Mon/Wed 9:00-10:30' },
    { id: 4, name: 'Machine Learning', code: 'CS502', credits: 4, instructor: 'Dr. P V Sivarambabu', seats: 30, schedule: 'Tue/Thu 10:00-11:30' },
    { id: 5, name: 'Cloud Computing', code: 'CS503', credits: 3, instructor: 'Prof. Surya Kiran', seats: 50, schedule: 'Mon/Wed 2:00-3:30' },
    { id: 6, name: 'Cyber Security', code: 'CS504', credits: 3, instructor: 'Prof. Arepalli Gopi', seats: 40, schedule: 'Fri 9:00-12:00' },
    { id: 7, name: 'Mobile App Development', code: 'CS505', credits: 4, instructor: 'Dr. Deppak', seats: 35, schedule: 'Tue/Thu 1:00-2:30' }
  ]);

  const [registrationMessage, setRegistrationMessage] = useState({ show: false, type: '', message: '' });

  const notices = [
    {
      title: 'Preilm payment due',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      date: '2024-01-15',
      priority: 'high',
      details: 'Last date to pay tuition fees without late fee. Online payment available through paid subscription.'
    },
    {
      title: 'Exam schedule',
      description: 'Norem ipsum dolor sit amet, consectetur adipiscing elit.',
      date: '2024-01-20',
      priority: 'medium',
      details: 'Mid-term examinations will start from Feb 1st. Check your exam schedule in the portal.'
    },
    {
      title: 'Holiday announcement',
      description: 'University will remain closed on Jan 26th for Republic Day.',
      date: '2024-01-10',
      priority: 'low',
      details: 'All academic activities will be suspended. Hostel facilities will be available.'
    },
    {
      title: 'Project submission',
      description: 'Final year project submissions deadline extended.',
      date: '2024-01-25',
      priority: 'high',
      details: 'Last date for final year project submission is now Feb 15th. Submit through online portal.'
    }
  ];

  // Filter notices based on selected filter
  const filteredNotices = notices.filter(notice => {
    if (selectedFilter === 'all') return true;
    return notice.priority === selectedFilter;
  });

  const handleReadMore = (notice) => {
    setSelectedNotice(notice);
  };

  const handleRegistration = (course) => {
    // Check if already registered
    const alreadyRegistered = registeredCourses.some(c => c.code === course.code);
    
    if (alreadyRegistered) {
      setRegistrationMessage({
        show: true,
        type: 'error',
        message: `❌ You are already registered for ${course.name} (${course.code})`
      });
      
      setTimeout(() => {
        setRegistrationMessage({ show: false, type: '', message: '' });
      }, 3000);
      
      return;
    }

    // Check if seats are available
    if (course.seats <= 0) {
      setRegistrationMessage({
        show: true,
        type: 'error',
        message: `❌ No seats available for ${course.name} (${course.code})`
      });
      
      setTimeout(() => {
        setRegistrationMessage({ show: false, type: '', message: '' });
      }, 3000);
      
      return;
    }

    // Register for the course
    const courseToRegister = {
      id: course.id,
      name: course.name,
      code: course.code,
      credits: course.credits,
      instructor: course.instructor,
      schedule: course.schedule,
      status: 'Registered'
    };

    setRegisteredCourses([...registeredCourses, courseToRegister]);
    
    // Reduce seats by 1
    const updatedAvailableCourses = availableCourses.map(c => 
      c.code === course.code ? { ...c, seats: c.seats - 1 } : c
    );
    setAvailableCourses(updatedAvailableCourses);

    // Show success message
    setRegistrationMessage({
      show: true,
      type: 'success',
      message: `✅ Successfully registered for ${course.name} (${course.code})`
    });

    setTimeout(() => {
      setRegistrationMessage({ show: false, type: '', message: '' });
    }, 3000);
  };

  // Unregister function
  const handleUnregister = (course) => {
    // Remove from registered courses
    const updatedRegisteredCourses = registeredCourses.filter(c => c.code !== course.code);
    setRegisteredCourses(updatedRegisteredCourses);
    
    // Increase seats in available courses
    const updatedAvailableCourses = availableCourses.map(c => 
      c.code === course.code ? { ...c, seats: c.seats + 1 } : c
    );
    setAvailableCourses(updatedAvailableCourses);

    // Show success message
    setRegistrationMessage({
      show: true,
      type: 'success',
      message: `✅ Successfully unregistered from ${course.name} (${course.code})`
    });

    setTimeout(() => {
      setRegistrationMessage({ show: false, type: '', message: '' });
    }, 3000);
  };

  const enrolledCourses = [
    { 
      name: 'Object oriented programming', 
      code: 'CS201', 
      instructor: 'Prof. Arepalli Gopi', 
      progress: 75,
      credits: 3,
      grade: 'A-',
      attendance: '85%',
      schedule: 'Mon/Wed 10:00 AM - 11:30 AM',
      room: 'Hall 301',
      syllabus: ['Introduction to OOP', 'Classes and Objects', 'Inheritance', 'Polymorphism', 'Encapsulation']
    },
    { 
      name: 'Fundamentals of database systems', 
      code: 'CS301', 
      instructor: 'Dr. Deppak', 
      progress: 60,
      credits: 4,
      grade: 'B+',
      attendance: '78%',
      schedule: 'Tue/Thu 2:00 PM - 3:30 PM',
      room: 'Lab 204',
      syllabus: ['Database Design', 'SQL', 'Normalization', 'Transactions', 'NoSQL']
    },
    { 
      name: 'Data Structures & Algorithms', 
      code: 'CS202', 
      instructor: 'Prof. Surya Kiran', 
      progress: 45,
      credits: 4,
      grade: 'B',
      attendance: '92%',
      schedule: 'Mon/Wed/Fri 1:00 PM - 2:00 PM',
      room: 'Hall 105',
      syllabus: ['Arrays & Linked Lists', 'Stacks & Queues', 'Trees & Graphs', 'Sorting', 'Searching']
    },
    { 
      name: 'Web Development', 
      code: 'CS401', 
      instructor: 'Dr. P V Sivarambabu', 
      progress: 30,
      credits: 3,
      grade: 'A',
      attendance: '95%',
      schedule: 'Tue/Thu 4:00 PM - 5:30 PM',
      room: 'Lab 101',
      syllabus: ['HTML/CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB']
    }
  ];

  const instructors = [
    { name: 'Prof. Arepalli Gopi', department: 'Computer Science', courses: ['OOP', 'Cyber Security'], email: 'agopi@university.edu' },
    { name: 'Dr. Deppak', department: 'Information Technology', courses: ['Database Systems', 'Mobile Dev'], email: 'deppak@university.edu' },
    { name: 'Prof. Surya Kiran', department: 'Computer Science', courses: ['AI', 'Algorithms', 'Cloud Computing'], email: 'suryakiran@university.edu' },
    { name: 'Dr. P V Sivarambabu', department: 'Web Development', courses: ['Web Dev', 'ML'], email: 'pvsivarambabu@university.edu' }
  ];

  const results = [
    { 
      semester: 'Fall 2023',
      courses: [
        { name: 'Object oriented programming', code: 'CS201', credits: 3, grade: 'A-', points: 3.7, status: 'Pass' },
        { name: 'Database Systems', code: 'CS301', credits: 4, grade: 'B+', points: 3.3, status: 'Pass' },
        { name: 'Data Structures', code: 'CS202', credits: 4, grade: 'B', points: 3.0, status: 'Pass' },
        { name: 'Web Development', code: 'CS401', credits: 3, grade: 'A', points: 4.0, status: 'Pass' }
      ],
      gpa: 3.5,
      totalCredits: 14,
      status: 'Published'
    },
    {
      semester: 'Spring 2023',
      courses: [
        { name: 'Computer Networks', code: 'CS305', credits: 3, grade: 'B+', points: 3.3, status: 'Pass' },
        { name: 'Operating Systems', code: 'CS310', credits: 4, grade: 'B', points: 3.0, status: 'Pass' },
        { name: 'Software Engineering', code: 'CS402', credits: 3, grade: 'A-', points: 3.7, status: 'Pass' }
      ],
      gpa: 3.33,
      totalCredits: 10,
      status: 'Published'
    }
  ];

  const registrationData = {
    currentSemester: 'Spring 2024',
    registrationStatus: 'Open',
    lastDate: 'Jan 30, 2024',
    availableCourses: availableCourses,
    registeredCourses: registeredCourses
  };

  const dropSemesterData = {
    currentSemester: 'Spring 2024',
    dropDeadline: 'Feb 15, 2024',
    refundPolicy: '100% refund before Jan 30, 50% refund before Feb 10',
    steps: [
      'Fill the drop semester application form',
      'Get approval from academic advisor',
      'Submit to registrar office',
      'Clear all dues',
      'Return library books'
    ],
    requirements: [
      'No outstanding fees',
      'Minimum CGPA 2.0',
      'No disciplinary actions',
      'Parent/Guardian consent (if applicable)'
    ]
  };

  const renderContent = () => {
    switch(selectedModule) {
      case 'dashboard':
        return (
          <div className="dashboard-content">
            <div className="welcome-section">
              <h1>Welcome back, {userData?.username || '2400031594'}!</h1>
              <p>Always stay updated in your student portal</p>
            </div>

            <div className="finance-cards">
              <div className="finance-card" onClick={() => setSelectedModule('payment')}>
                <h3>Total Payable</h3>
                <div className="amount">$10,000</div>
                <span className="card-link">View Details →</span>
              </div>
              <div className="finance-card" onClick={() => setSelectedModule('payment')}>
                <h3>Total Paid</h3>
                <div className="amount">$5,000</div>
                <span className="card-link">View Details →</span>
              </div>
              <div className="finance-card" onClick={() => setSelectedModule('payment')}>
                <h3>Others</h3>
                <div className="amount">$300</div>
                <span className="card-link">View Details →</span>
              </div>
            </div>

            {/* All Modules in Boxes */}
            <div className="modules-grid">
              <h2 className="modules-title">Quick Access Modules</h2>
              <div className="modules-box-container">
                <div className="module-box" onClick={() => setSelectedModule('payment')}>
                  <div className="module-box-icon">💰</div>
                  <div className="module-box-name">Payment Info</div>
                  <div className="module-box-description">View fees, payments & history</div>
                </div>

                <div className="module-box" onClick={() => setSelectedModule('registration')}>
                  <div className="module-box-icon">📝</div>
                  <div className="module-box-name">Registration</div>
                  <div className="module-box-description">Register for courses</div>
                </div>

                <div className="module-box" onClick={() => setSelectedModule('courses')}>
                  <div className="module-box-icon">📚</div>
                  <div className="module-box-name">Courses</div>
                  <div className="module-box-description">View enrolled courses</div>
                </div>

                <div className="module-box" onClick={() => setSelectedModule('drop-semester')}>
                  <div className="module-box-icon">❌</div>
                  <div className="module-box-name">Drop Semester</div>
                  <div className="module-box-description">Request to drop semester</div>
                </div>

                <div className="module-box" onClick={() => setSelectedModule('result')}>
                  <div className="module-box-icon">📈</div>
                  <div className="module-box-name">Result</div>
                  <div className="module-box-description">Check academic results</div>
                </div>

                <div className="module-box" onClick={() => setSelectedModule('notice')}>
                  <div className="module-box-icon">📢</div>
                  <div className="module-box-name">Notice</div>
                  <div className="module-box-description">View all notices</div>
                </div>

                <div className="module-box" onClick={() => setSelectedModule('analytics')}>
                  <div className="module-box-icon">📊</div>
                  <div className="module-box-name">Analytics</div>
                  <div className="module-box-description">Performance insights</div>
                </div>
              </div>
            </div>

            <div className="content-grid">
              <div className="courses-section" onClick={() => setSelectedModule('courses')}>
                <div className="section-header">
                  <h2>Enrolled Courses</h2>
                  <span className="view-all">View all →</span>
                </div>
                {enrolledCourses.slice(0, 2).map((course, index) => (
                  <div key={index} className="course-item">
                    <div className="course-info">
                      <span className="course-name">{course.name}</span>
                      <span className="course-code">{course.code}</span>
                    </div>
                    <button className="view-btn">View</button>
                  </div>
                ))}
              </div>

              <div className="notices-section">
                <div className="section-header">
                  <h2>Daily notice</h2>
                  <button className="see-all" onClick={() => setSelectedModule('notice')}>See all</button>
                </div>
                {notices.slice(0, 2).map((notice, index) => (
                  <div key={index} className={`notice-item priority-${notice.priority}`}>
                    <h3>{notice.title}</h3>
                    <p>{notice.description}</p>
                    <button className="see-more" onClick={() => {
                      setSelectedModule('notice');
                      handleReadMore(notice);
                    }}>See more</button>
                  </div>
                ))}
              </div>
            </div>

            <div className="course-instructors" onClick={() => setSelectedModule('courses')}>
              <h2>Course instructors</h2>
              <div className="instructors-list">
                {instructors.map((instructor, index) => (
                  <div key={index} className="instructor-card">
                    <span className="instructor-icon">👨‍🏫</span>
                    <span className="instructor-name">{instructor.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'payment':
        return (
          <div className="module-content">
            <h2>Payment Information</h2>
            <div className="payment-details">
              <div className="detail-card">
                <h3>Total Payable</h3>
                <div className="amount-large">$10,000</div>
                <p>Due Date: Dec 31, 2024</p>
                <p className="detail-note">Includes tuition, library, and lab fees</p>
              </div>
              <div className="detail-card">
                <h3>Total Paid</h3>
                <div className="amount-large">$5,000</div>
                <p>Last Payment: Jan 15, 2024</p>
                <p className="detail-note">Payment method: Credit Card</p>
              </div>
              <div className="detail-card">
                <h3>Others</h3>
                <div className="amount-large">$300</div>
                <p>Library Fee: $100<br/>Lab Fee: $200</p>
                <p className="detail-note">Optional fees</p>
              </div>
            </div>
            
            <div className="payment-breakdown">
              <h3>Payment Breakdown</h3>
              <table className="breakdown-table">
                <thead>
                  <tr>
                    <th>Description</th>
                    <th>Amount</th>
                    <th>Due Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Tuition Fee - Spring 2024</td>
                    <td>$4,000</td>
                    <td>Jan 30, 2024</td>
                    <td><span className="status-pending">Pending</span></td>
                  </tr>
                  <tr>
                    <td>Library Fee</td>
                    <td>$100</td>
                    <td>Jan 30, 2024</td>
                    <td><span className="status-pending">Pending</span></td>
                  </tr>
                  <tr>
                    <td>Lab Fee - CS Courses</td>
                    <td>$200</td>
                    <td>Jan 30, 2024</td>
                    <td><span className="status-pending">Pending</span></td>
                  </tr>
                  <tr>
                    <td>Tuition Fee - Fall 2023</td>
                    <td>$4,000</td>
                    <td>Dec 15, 2023</td>
                    <td><span className="status-paid">Paid</span></td>
                  </tr>
                  <tr>
                    <td>Hostel Fee</td>
                    <td>$1,000</td>
                    <td>Dec 15, 2023</td>
                    <td><span className="status-paid">Paid</span></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="payment-history">
              <h3>Payment History</h3>
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Description</th>
                    <th>Amount</th>
                    <th>Method</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Jan 15, 2024</td>
                    <td>Tuition Fee - Installment</td>
                    <td>$2,500</td>
                    <td>Credit Card</td>
                    <td><span className="status-paid">Paid</span></td>
                  </tr>
                  <tr>
                    <td>Dec 20, 2023</td>
                    <td>Library Fee</td>
                    <td>$100</td>
                    <td>Debit Card</td>
                    <td><span className="status-paid">Paid</span></td>
                  </tr>
                  <tr>
                    <td>Dec 10, 2023</td>
                    <td>Tuition Fee - Fall</td>
                    <td>$2,400</td>
                    <td>Bank Transfer</td>
                    <td><span className="status-paid">Paid</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'registration':
        return (
          <div className="module-content">
            <h2>Course Registration</h2>
            
            <div className="registration-status">
              <div className="status-card">
                <h3>Current Semester</h3>
                <p className="semester">{registrationData.currentSemester}</p>
                <p className={`status-badge ${registrationData.registrationStatus.toLowerCase()}`}>
                  {registrationData.registrationStatus}
                </p>
                <p className="deadline">Last Date: {registrationData.lastDate}</p>
              </div>
            </div>

            <div className="registration-sections">
              {/* Registered Courses Section */}
              <div className="registered-courses">
                <h3>My Registered Courses</h3>
                {registeredCourses.length > 0 ? (
                  registeredCourses.map((course) => (
                    <div key={course.id} className="registered-course-card">
                      <div className="registered-course-info">
                        <h4>{course.name}</h4>
                        <p className="course-code">{course.code}</p>
                        <p className="course-details">📚 {course.credits} credits • 👨‍🏫 {course.instructor}</p>
                        <p className="course-schedule">⏰ {course.schedule}</p>
                      </div>
                      <div className="registered-course-actions">
                        <span className="status-registered">✓ Registered</span>
                        <button 
                          className="unregister-btn"
                          onClick={() => handleUnregister(course)}
                        >
                          Unregister
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="no-courses">No registered courses yet.</p>
                )}
              </div>

              {/* Available Courses Section */}
              <div className="available-courses">
                <h3>Available Courses for Registration</h3>
                <div className="courses-registration-grid">
                  {availableCourses.map((course) => (
                    <div key={course.id} className="course-registration-card">
                      <h4>{course.name}</h4>
                      <p className="course-code">{course.code}</p>
                      
                      <div className="course-details">
                        <div className="course-detail-item">
                          <span className="detail-label">📚 Credits:</span>
                          <span className="detail-value">{course.credits}</span>
                        </div>
                        <div className="course-detail-item">
                          <span className="detail-label">👨‍🏫 Instructor:</span>
                          <span className="detail-value">{course.instructor}</span>
                        </div>
                        <div className="course-detail-item">
                          <span className="detail-label">🪑 Seats:</span>
                          <span className={`detail-value ${
                            course.seats > 20 ? 'seats-high' : 
                            course.seats > 10 ? 'seats-medium' : 'seats-low'
                          }`}>{course.seats}</span>
                        </div>
                        <div className="course-detail-item">
                          <span className="detail-label">⏰ Schedule:</span>
                          <span className="detail-value">{course.schedule}</span>
                        </div>
                      </div>

                      <button 
                        className="register-btn" 
                        onClick={() => handleRegistration(course)}
                        disabled={course.seats <= 0}
                      >
                        {course.seats > 0 ? 'Register' : 'Full'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'courses':
        return (
          <div className="module-content">
            <h2>My Courses</h2>
            <div className="courses-grid">
              {enrolledCourses.map((course, index) => (
                <div key={index} className="course-detail-card">
                  <h3>{course.name}</h3>
                  <p className="course-code">Code: {course.code}</p>
                  <p className="course-instructor">👨‍🏫 {course.instructor}</p>
                  <p className="course-detail">📚 Credits: {course.credits}</p>
                  <p className="course-detail">📊 Grade: {course.grade}</p>
                  <p className="course-detail">📈 Attendance: {course.attendance}</p>
                  <p className="course-detail">⏰ {course.schedule}</p>
                  <p className="course-detail">🏛️ Room: {course.room}</p>
                  
                  <div className="course-progress">
                    <div className="progress-label">
                      <span>Progress</span>
                      <span>{course.progress}%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${course.progress}%` }}></div>
                    </div>
                  </div>

                  <div className="syllabus-section">
                    <h4>Syllabus</h4>
                    <ul>
                      {course.syllabus.map((topic, i) => (
                        <li key={i}>{topic}</li>
                      ))}
                    </ul>
                  </div>

                  {/* View Full Details button removed */}
                </div>
              ))}
            </div>
          </div>
        );

      case 'drop-semester':
        return (
          <div className="module-content">
            <h2>Drop Semester</h2>
            
            <div className="drop-warning">
              <span className="warning-icon">⚠️</span>
              <p>Dropping a semester is a serious decision. Please review all information carefully.</p>
            </div>

            <div className="drop-info-grid">
              <div className="drop-info-card">
                <h3>Current Semester</h3>
                <p className="semester">{dropSemesterData.currentSemester}</p>
                <p className="deadline">Drop Deadline: {dropSemesterData.dropDeadline}</p>
              </div>

              <div className="drop-info-card">
                <h3>Refund Policy</h3>
                <p>{dropSemesterData.refundPolicy}</p>
              </div>
            </div>

            <div className="drop-sections">
              <div className="drop-steps">
                <h3>Steps to Drop Semester</h3>
                <ol>
                  {dropSemesterData.steps.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>
              </div>

              <div className="drop-requirements">
                <h3>Requirements</h3>
                <ul>
                  {dropSemesterData.requirements.map((req, index) => (
                    <li key={index}>{req}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="drop-form">
              <h3>Drop Semester Application</h3>
              <form>
                <div className="form-group">
                  <label>Reason for dropping</label>
                  <select>
                    <option>Medical reasons</option>
                    <option>Personal reasons</option>
                    <option>Financial difficulties</option>
                    <option>Academic reasons</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Detailed explanation</label>
                  <textarea rows="4" placeholder="Please provide detailed explanation..."></textarea>
                </div>

                <div className="form-group">
                  <label>Supporting documents</label>
                  <input type="file" />
                </div>

                <div className="form-checkbox">
                  <input type="checkbox" id="confirm" />
                  <label htmlFor="confirm">I understand the consequences of dropping a semester</label>
                </div>

                <button type="submit" className="submit-drop-btn">Submit Application</button>
              </form>
            </div>
          </div>
        );

      case 'result':
        return (
          <div className="module-content">
            <h2>Academic Results</h2>
            
            <div className="overall-gpa">
              <div className="gpa-card">
                <h3>Overall CGPA</h3>
                <p className="gpa-value">3.42</p>
                <p>Total Credits: 24</p>
              </div>
            </div>

            {results.map((semester, index) => (
              <div key={index} className="semester-result">
                <div className="semester-header">
                  <h3>{semester.semester}</h3>
                  <p className="semester-gpa">GPA: {semester.gpa}</p>
                  <p className="semester-status">{semester.status}</p>
                </div>

                <table className="result-table">
                  <thead>
                    <tr>
                      <th>Course Code</th>
                      <th>Course Name</th>
                      <th>Credits</th>
                      <th>Grade</th>
                      <th>Grade Points</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {semester.courses.map((course, idx) => (
                      <tr key={idx}>
                        <td>{course.code}</td>
                        <td>{course.name}</td>
                        <td>{course.credits}</td>
                        <td className={`grade-${course.grade}`}>{course.grade}</td>
                        <td>{course.points}</td>
                        <td><span className={`status-${course.status.toLowerCase()}`}>{course.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colSpan="2">Total</td>
                      <td>{semester.totalCredits}</td>
                      <td colSpan="3">GPA: {semester.gpa}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            ))}

            <div className="transcript-request">
              <h3>Request Transcript</h3>
              <button className="request-btn">Request Official Transcript</button>
            </div>
          </div>
        );

      case 'notice':
        return (
          <div className="module-content">
            <h2>All Notices</h2>
            
            <div className="notice-filters">
              <button 
                className={`filter-btn ${selectedFilter === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedFilter('all')}
              >
                All
              </button>
              <button 
                className={`filter-btn ${selectedFilter === 'high' ? 'active' : ''}`}
                onClick={() => setSelectedFilter('high')}
              >
                High Priority
              </button>
              <button 
                className={`filter-btn ${selectedFilter === 'medium' ? 'active' : ''}`}
                onClick={() => setSelectedFilter('medium')}
              >
                Medium Priority
              </button>
              <button 
                className={`filter-btn ${selectedFilter === 'low' ? 'active' : ''}`}
                onClick={() => setSelectedFilter('low')}
              >
                Low Priority
              </button>
            </div>

            <div className="notices-list">
              {filteredNotices.map((notice, index) => (
                <div key={index} className={`notice-detail priority-${notice.priority}`}>
                  <div className="notice-header">
                    <h3>{notice.title}</h3>
                    <span className="notice-date">📅 {notice.date}</span>
                  </div>
                  <p className="notice-description">{notice.description}</p>
                  <p className="notice-full-details">{notice.details}</p>
                  <div className="notice-footer">
                    <span className={`priority-badge ${notice.priority}`}>
                      {notice.priority.toUpperCase()}
                    </span>
                    <button className="read-more" onClick={() => handleReadMore(notice)}>
                      Read More
                    </button>
                  </div>
                </div>
              ))}
              
              {filteredNotices.length === 0 && (
                <div className="no-notices">
                  <p>No notices found for this priority</p>
                </div>
              )}
            </div>

            {/* Notice Detail Modal */}
            {selectedNotice && (
              <div className="notice-modal" onClick={() => setSelectedNotice(null)}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                  <div className="modal-header">
                    <h3>{selectedNotice.title}</h3>
                    <button className="close-modal" onClick={() => setSelectedNotice(null)}>×</button>
                  </div>
                  <div className="modal-body">
                    <p className="notice-date">📅 {selectedNotice.date}</p>
                    <p className="notice-priority">
                      <span className={`priority-badge ${selectedNotice.priority}`}>
                        {selectedNotice.priority.toUpperCase()} PRIORITY
                      </span>
                    </p>
                    <p className="notice-description">{selectedNotice.description}</p>
                    <p className="notice-full-details">{selectedNotice.details}</p>
                    <div className="notice-additional">
                      <h4>Additional Information:</h4>
                      <p>• Please check your email for more details</p>
                      <p>• Contact the administrative office for queries</p>
                      <p>• Relevant documents can be submitted online</p>
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button className="modal-btn" onClick={() => setSelectedNotice(null)}>
                      Close
                    </button>
                    <button className="modal-btn primary">Mark as Read</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      case 'analytics':
        return (
          <div className="module-content">
            <h2>Academic Analytics</h2>
            
            <div className="analytics-summary">
              <div className="summary-card">
                <h3>Current GPA</h3>
                <p className="summary-value">3.5</p>
                <p>↑ 0.2 from last sem</p>
              </div>
              <div className="summary-card">
                <h3>Attendance</h3>
                <p className="summary-value">87%</p>
                <p>Above average</p>
              </div>
              <div className="summary-card">
                <h3>Courses Completed</h3>
                <p className="summary-value">12</p>
                <p>8 remaining</p>
              </div>
            </div>

            <div className="analytics-charts">
              <div className="chart-card">
                <h3>Grade Distribution</h3>
                <div className="chart-placeholder">
                  <div className="bar-chart">
                    <div className="bar" style={{height: '80px'}}>A: 4</div>
                    <div className="bar" style={{height: '60px'}}>B: 5</div>
                    <div className="bar" style={{height: '30px'}}>C: 2</div>
                    <div className="bar" style={{height: '10px'}}>D: 1</div>
                  </div>
                </div>
              </div>

              <div className="chart-card">
                <h3>Attendance Trend</h3>
                <div className="chart-placeholder">
                  <div className="line-chart">
                    <p>Attendance over semesters: 85% → 87% → 86% → 89%</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="performance-insights">
              <h3>Performance Insights</h3>
              <ul>
                <li>✅ Your GPA has improved by 0.2 points</li>
                <li>⚠️ Attendance in CS301 is below 80%</li>
                <li>📊 You're in top 15% of your class</li>
                <li>🎯 Complete 4 more courses to graduate</li>
              </ul>
            </div>
          </div>
        );

      default:
        return (
          <div className="module-content">
            <h2>{modules.find(m => m.id === selectedModule)?.name}</h2>
            <p>Content for {selectedModule} module goes here.</p>
          </div>
        );
    }
  };

  return (
    <div className="enhanced-student-dashboard">
      <button className="logout-btn" onClick={onLogout}>Logout</button>
      
      <div className="dashboard-container">
        <div className="enhanced-sidebar">
          <div className="sidebar-header">
            <div className="logo-container">
              <span className="logo-icon">{getLogo().split(' ')[0]}</span>
              <span className="logo-text">{getLogo()}</span>
            </div>
            <div className="date-display">
              <span className="date-icon">📅</span>
              <span className="date-text">{currentDate}</span>
            </div>
          </div>
          
          <nav className="enhanced-nav">
            {modules.map((module) => (
              <div
                key={module.id}
                className={`nav-item ${selectedModule === module.id ? 'active' : ''}`}
                onClick={() => setSelectedModule(module.id)}
              >
                <span className="nav-icon">{module.icon}</span>
                <span className="nav-label">{module.name}</span>
                {selectedModule === module.id && <span className="active-indicator">●</span>}
              </div>
            ))}
          </nav>

          <div className="sidebar-footer">
            {/* No username display */}
          </div>
        </div>

        <div className="enhanced-main-content">
          {registrationMessage.show && (
            <div className={`registration-message ${registrationMessage.type}`}>
              {registrationMessage.message}
            </div>
          )}
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;