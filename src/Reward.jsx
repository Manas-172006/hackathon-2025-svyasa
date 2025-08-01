import React from 'react';
import './Reward.css';

function Reward({ score }) {
  let reward = null;

  if (score >= 100) {
    reward = {
      level: 'Gold',
      message: 'Incredible! You\'ve achieved the Gold Medal!',
      emoji: '🥇',
      className: 'gold'
    };
  } else if (score >= 50) {
    reward = {
      level: 'Silver',
      message: 'Great job! You\'ve earned the Silver Medal!',
      emoji: '🥈',
      className: 'silver'
    };
  } else if (score >= 25) {
    reward = {
      level: 'Bronze',
      message: 'Well done! You\'ve won the Bronze Medal!',
      emoji: '🥉',
      className: 'bronze'
    };
  }

  if (!reward) {
    return null; // Don't show anything if no reward is earned yet
  }

  return (
    <div className={`reward-alert ${reward.className}`}>
      <span className="reward-emoji">{reward.emoji}</span>
      <div className="reward-text">
        <strong>{reward.level} Medal Unlocked!</strong>
        <p>{reward.message}</p>
      </div>
    </div>
  );
}

export default Reward;
