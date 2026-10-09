import { useLoaderData } from 'react-router-dom';
import './History.css';

export default function History() {
  const history = useLoaderData() || [];

  const getStatusClass = (status) => {
    switch (status?.toUpperCase()) {
      case 'COMPLETED':
        return 'status-badge status-completed';
      case 'DRAW':
        return 'status-badge status-draw';
      case 'FORFEITED':
        return 'status-badge status-forfeited';
      default:
        return 'status-badge';
    }
  };

  return (
    <div className="history-container">
      <div className="history-header">
        <h1 className="history-title">Match History</h1>
        <p className="history-subtitle">Log of all your recent games</p>
      </div>

      <div className="history-card">
        <div className="history-table-head">
          <span className="col-match-id">Match ID</span>
          <span className="col-status">Status</span>
          <span className="col-winner">Winner</span>
        </div>

        <div className="history-list">
          {history.length > 0 ? (
            history.map((match) => (
              <div key={match.match_id} className="history-row">
                <div className="col-match-id">
                  <span className="match-tag">#{match.match_id}</span>
                </div>

                <div className="col-status">
                  <span className={getStatusClass(match.status)}>
                    {match.status?.replace('_', ' ')}
                  </span>
                </div>

                <div className="col-winner">
                  {match.winner_id ? (
                    <span className="winner-badge">
                      <span className="winner-icon">🏆</span>
                      <span className="winner-text">User #{match.winner_id}</span>
                    </span>
                  ) : (
                    <span className="no-winner-badge">
                      <span className="no-winner-icon">🤝</span>
                      <span className="no-winner-text">No Winner</span>
                    </span>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="history-empty">
              No match history available yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}