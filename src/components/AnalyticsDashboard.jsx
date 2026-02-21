import React from 'react';
import { Line, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import '../styles/AnalyticsDashboard.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const AnalyticsDashboard = ({ userData, onLogout }) => {
  const lineChartData = {
    labels: ['Jan 1', 'Jan 7', 'Jan 14', 'Jan 21', 'Jan 28'],
    datasets: [
      {
        label: 'Sessions',
        data: [60, 40, 20, 45, 35],
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.4
      }
    ]
  };

  const pieChartData = {
    labels: ['Email', 'Referral', 'Paid Search', 'Other', 'Direct', 'Social', 'Display', 'Organic Search'],
    datasets: [
      {
        data: [40, 40, 37, 35, 32, 28, 27, 10],
        backgroundColor: [
          '#FF6384',
          '#36A2EB',
          '#FFCE56',
          '#4BC0C0',
          '#9966FF',
          '#FF9F40',
          '#FF6384',
          '#C9CBCF'
        ]
      }
    ]
  };

  const metrics = [
    { label: 'Engaged Sessions', value: '1,158' },
    { label: 'Engagement Rate', value: '24.31%' },
    { label: 'Sessions', value: '755' },
    { label: 'Sessions per User', value: '35.55' },
    { label: 'Active Users', value: '982' },
    { label: 'Average Engagement Time', value: '00:00:30' },
    { label: 'New Users', value: '841' },
    { label: 'Total Users', value: '469' },
    { label: 'User Engagement', value: '21m 32s' },
    { label: 'Views', value: '681' },
    { label: 'Conversions', value: '931' }
  ];

  return (
    <div className="analytics-dashboard">
      <button className="logout-btn" onClick={onLogout}>Logout</button>
      
      <div className="analytics-header">
        <h1>Web Analytics Dashboard</h1>
        <p className="date">January 2024</p>
      </div>

      <div className="analytics-grid">
        <div className="chart-card sessions-chart">
          <h3>Sessions</h3>
          <Line data={lineChartData} options={{ responsive: true }} />
        </div>

        <div className="metrics-grid">
          {metrics.slice(0, 6).map((metric, index) => (
            <div key={index} className="metric-card">
              <div className="metric-value">{metric.value}</div>
              <div className="metric-label">{metric.label}</div>
            </div>
          ))}
        </div>

        <div className="metrics-grid">
          {metrics.slice(6).map((metric, index) => (
            <div key={index} className="metric-card">
              <div className="metric-value">{metric.value}</div>
              <div className="metric-label">{metric.label}</div>
            </div>
          ))}
        </div>

        <div className="chart-card pie-chart">
          <h3>Traffic Sources</h3>
          <Pie data={pieChartData} options={{ responsive: true }} />
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;