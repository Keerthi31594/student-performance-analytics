import React from 'react';
import '../styles/KidsDashboard.css';

const KidsDashboard = ({ userData, onLogout }) => {
  const activities = [
    { level: 'Level 1', title: 'Sling King', description: 'Parnika can now identify different alphabets, colors and shapes.', date: 'April 15' },
    { level: 'Level 3', title: 'Simple Colors', description: 'Parnika can now identify different alphabets, colors and shapes.', date: 'April 16' },
    { level: 'Level 5', title: 'Animal Memory', description: 'Skill Failed', date: 'April 17' }
  ];

  const overviewData = [
    { subject: 'Foundational Skills', grade: 'A+', ranking: 'Top 2%', time: '124 mins', color: '🟩' },
    { subject: 'Science', grade: 'A B', ranking: 'Top 9%', time: '82 mins', color: '🟩' },
    { subject: 'Reading', grade: 'C', ranking: 'Top 2%', time: '97 mins', color: '🟩' },
    { subject: 'Mathematics', grade: 'F', ranking: 'Bottom 2%', time: '12 mins', color: '🟩' },
    { subject: 'Writing & Language', grade: 'B+', ranking: 'Top 4%', time: '134 mins', color: '🟩' }
  ];

  const studyTimeData = {
    thisWeek: [5, 4, 3, 2, 1, 0, 0],
    lastWeek: [5, 4, 3, 2, 1, 0, 0],
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  };

  return (
    <div className="kids-dashboard">
      <button className="logout-btn" onClick={onLogout}>Logout</button>
      
      <div className="dashboard-header">
        <h1>Dashboard</h1>
      </div>

      <div className="kids-grid">
        <div className="activity-feed">
          <h2>Activity Newsfeed</h2>
          {activities.map((activity, index) => (
            <div key={index} className="activity-item">
              <div className="activity-level">{activity.level}</div>
              <div className="activity-title">{activity.title}</div>
              <div className="activity-description">{activity.description}</div>
              <div className="activity-date">{activity.date}</div>
            </div>
          ))}
        </div>

        <div className="study-time">
          <h2>Study Time</h2>
          <div className="study-time-comparison">
            <div className="week-section">
              <h3>This Week</h3>
              {studyTimeData.days.map((day, index) => (
                <div key={index} className="study-day">
                  <span className="day-name">{day}</span>
                  <span className="day-hours">{studyTimeData.thisWeek[index]} hrs</span>
                </div>
              ))}
            </div>
            <div className="week-section">
              <h3>Last Week</h3>
              {studyTimeData.days.map((day, index) => (
                <div key={index} className="study-day">
                  <span className="day-name">{day}</span>
                  <span className="day-hours">{studyTimeData.lastWeek[index]} hrs</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="overview">
          <h2>Overview</h2>
          <table className="overview-table">
            <thead>
              <tr>
                <th></th>
                <th>Grade</th>
                <th>Global Ranking</th>
                <th>Study Time</th>
              </tr>
            </thead>
            <tbody>
              {overviewData.map((item, index) => (
                <tr key={index}>
                  <td>
                    <span className="subject-color">{item.color}</span>
                    <span className="subject-name">{item.subject}</span>
                  </td>
                  <td className={`grade-${item.grade.replace('+', '-plus')}`}>{item.grade}</td>
                  <td>{item.ranking}</td>
                  <td>{item.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pie-chart-card">
          <h2>Time spent Overall</h2>
          <div className="pie-chart-placeholder">
            <div className="pie-value">62.8 minutes</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KidsDashboard;