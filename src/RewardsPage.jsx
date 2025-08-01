import React from 'react';
import './RewardsPage.css';

// This component now serves as the Rewards page
function RewardsPage() {
  const rewards = [
    {
      level: 'Bronze',
      message: 'Awarded for reaching 25 points!',
      emoji: '🥉',
      className: 'bronze'
    },
    {
      level: 'Silver',
      message: 'Awarded for reaching 50 points!',
      emoji: '🥈',
      className: 'silver'
    },
    {
      level: 'Gold',
      message: 'Awarded for reaching 100 points!',
      emoji: '🥇',
      className: 'gold'
    }
  ];

  return (
    <div className="rewards-page-container">
      <h1 style={{color: "black"}}>Your Rewards</h1>
      <p style={{color: "black"}}>Here are the medals you can unlock by tracking your habits.</p>
      <div className="rewards-list">
        {rewards.map(reward => (
          <div key={reward.level} className={`reward-alert ${reward.className}`}>
            <span className="reward-emoji">{reward.emoji}</span>
            <div className="reward-text">
              <strong>{reward.level} Medal</strong>
              <p>{reward.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RewardsPage;
