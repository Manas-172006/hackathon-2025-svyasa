import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './ProgressView.css';

function ProgressView() {
  const [weeklyData, setWeeklyData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);

  useEffect(() => {
    const savedProgress = JSON.parse(localStorage.getItem('dailyProgress')) || {};
    const dates = Object.keys(savedProgress);

    // Process weekly data (last 7 days)
    const last7Days = [...Array(7)].map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      return d.toISOString().slice(0, 10);
    }).reverse();

    const weeklyScores = last7Days.map(date => ({
      date: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
      score: savedProgress[date] ? savedProgress[date].score : 0,
    }));
    setWeeklyData(weeklyScores);

    // Process monthly data (last 6 months)
    const monthlyScores = {};
    dates.forEach(date => {
      const month = date.substring(0, 7); // YYYY-MM
      if (!monthlyScores[month]) {
        monthlyScores[month] = [];
      }
      monthlyScores[month].push(savedProgress[date].score);
    });

    const last6Months = [...Array(6)].map((_, i) => {
        const d = new Date();
        d.setMonth(d.getMonth() - i);
        return d.toISOString().slice(0, 7);
    }).reverse();

    const monthlyAvgScores = last6Months.map(month => {
        const scores = monthlyScores[month] || [0];
        const average = scores.reduce((a, b) => a + b, 0) / scores.length;
        return {
            month: new Date(month + '-02').toLocaleDateString('en-US', { month: 'short' }),
            averageScore: Math.round(average),
        };
    });
    setMonthlyData(monthlyAvgScores);

  }, []);

  return (
    <div className="progress-view-container">
      <h1>Your Progress</h1>
      
      <div className="chart-container">
        <h2>Last 7 Days</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="score" fill="#8884d8" name="Daily Score" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-container">
        <h2>Monthly Average</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="averageScore" fill="#82ca9d" name="Average Score" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ProgressView;
