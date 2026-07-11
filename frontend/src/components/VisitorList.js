import React from 'react';
import './VisitorList.css';

function VisitorList({ visitors, onSignOut, loading }) {
  if (visitors.length === 0) {
    return (
      <div className="visitor-list-empty">
        <p>No active visitors at this location</p>
      </div>
    );
  }

  return (
    <div className="visitor-list">
      {visitors.map(visitor => {
        const signInTime = new Date(visitor.sign_in_time);
        const timeDisplay = signInTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        return (
          <div key={visitor.id} className="visitor-card">
            <div className="visitor-info">
              <div className="visitor-name">
                {visitor.first_name} {visitor.last_name}
              </div>
              {visitor.company && (
                <div className="visitor-company">{visitor.company}</div>
              )}
              {visitor.purpose && (
                <div className="visitor-purpose">{visitor.purpose}</div>
              )}
              <div className="visitor-time">Signed in: {timeDisplay}</div>
            </div>
            <button
              className="btn-sign-out"
              onClick={() => onSignOut(visitor.id)}
              disabled={loading}
            >
              Sign Out
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default VisitorList;
