import React, { useState, useEffect, useRef } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import Reward from './Reward'; // Import the new Reward component
import './Dashboard.css';

const defaultHabits = [
  { id: 1, text: "Use a reusable water bottle", points: 15, emoji: '💧' },
  { id: 2, text: "Switch off lights when leaving", points: 10, emoji: '💡' },
  { id: 3, text: "Take public transport or walk", points: 20, emoji: '🚶‍♀️' },
  { id: 4, text: "Bring your own shopping bag", points: 10, emoji: '🛍️' },
  { id: 5, text: "Eat a plant-based meal", points: 15, emoji: '🥗' },
  { id: 6, text: "Recycle properly", points: 10, emoji: '♻️' },
  { id: 7, text: "Use cold water for washing", points: 10, emoji: '❄️' },
  { id: 8, text: "Unplug unused electronics", points: 10, emoji: '🔌' },
  { id: 9, text: "Use a reusable coffee cup", points: 5, emoji: '☕' },
  { id: 10, text: "Go paperless for bills", points: 5, emoji: '🧾' },
  { id: 11, text: "Air dry clothes", points: 10, emoji: '🌬️' },
  { id: 12, text: "Compost food scraps", points: 15, emoji: '🥕' },
];

function Dashboard() {
  const fileInputRef = useRef(null);

  const handleCameraClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      console.log('Selected file:', file.name);
      // You can add logic here to handle the uploaded file
    }
  };
  const [habits, setHabits] = useState(() => {
    const savedHabits = localStorage.getItem('habits');
    return savedHabits ? JSON.parse(savedHabits) : defaultHabits;
  });
  const [newHabit, setNewHabit] = useState('');
  const handleAddHabit = (e) => {
    e.preventDefault();
    if (newHabit.trim() === '') return;

    const newHabitObject = {
      id: habits.length > 0 ? Math.max(...habits.map(h => h.id)) + 1 : 1,
      text: newHabit,
      points: 10, // Default points for custom habits
      emoji: '✨' // Default emoji
    };

    setHabits([...habits, newHabitObject]);
    setNewHabit('');
  };

  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits));
  }, [habits]);

  const [selected, setSelected] = useState(() => {
    // Initialize state from localStorage if available
    const savedToday = localStorage.getItem('dailyProgress');
    if (savedToday) {
      const today = new Date().toISOString().slice(0, 10);
      const progress = JSON.parse(savedToday);
      return progress[today] ? progress[today].selectedHabits : [];
    }
    return [];
  });

  const toggleHabit = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((h) => h !== id) : [...prev, id]
    );
  };

  const totalScore = selected.reduce(
    (sum, id) => sum + habits.find((h) => h.id === id).points,
    0
  );

  // Effect to save progress to localStorage
  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
    const savedProgress = JSON.parse(localStorage.getItem('dailyProgress')) || {};
    
    const updatedProgress = {
      ...savedProgress,
      [today]: { score: totalScore, selectedHabits: selected }
    };
    
    localStorage.setItem('dailyProgress', JSON.stringify(updatedProgress));
  }, [selected, totalScore]);

  const chartData = habits
    .filter(habit => selected.includes(habit.id))
    .map(habit => ({ name: habit.emoji, points: habit.points }));

  return (
    <div className="dashboard">
      <h1>EcoTracker</h1>
      <div className="eco-score">
        <h3>Your Eco Score</h3>
        <div className="score-display">{totalScore}</div>
        <div className="progress-bar-container">
          <div className="progress-bar" style={{ width: `${totalScore}%` }}></div>
        </div>
      </div>
      <Reward score={totalScore} />
      <h2>Daily Green Habits</h2>
      <p>Check off the eco-friendly actions you complete today</p>
      <div className="add-habit-container">
        <form onSubmit={handleAddHabit}>
          <input
            type="text"
            value={newHabit}
            onChange={(e) => setNewHabit(e.target.value)}
            placeholder="Add a new habit..."
            
          />
          <button type="submit">Add</button>
        </form>
      </div>

      <div className="habits-grid">
        {habits.map((habit) => (
          <div
            key={habit.id}
            className={`habit-card ${selected.includes(habit.id) ? 'selected' : ''}`}
            onClick={() => toggleHabit(habit.id)}
          >
            <input
              type="checkbox"
              checked={selected.includes(habit.id)}
              readOnly
            />
            <div className="habit-emoji">{habit.emoji}</div>
            <div className="habit-text">
              <strong>{habit.text}</strong>
              <p>+{habit.points} points</p>
            </div>
          </div>
        ))}
      </div>

      <div className="habit-progress-container">
        <h2>Points per Habit</h2>
        <BarChart
          width={730}
          height={250}
          data={chartData}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="points" fill="#82ca9d" />
        </BarChart>
      </div>

      {/* Camera Icon for File Upload */}
      <div className="camera-icon-container" onClick={handleCameraClick}>
        📸
        <input
          type="file"
          ref={fileInputRef}
          style={{ display: 'none' }}
          onChange={handleFileChange}
          accept="image/*"
        />
      </div>
    </div>
  );
}

export default Dashboard;