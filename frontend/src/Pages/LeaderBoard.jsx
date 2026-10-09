import { useLoaderData } from 'react-router-dom';
import './LeaderBoard.css';

export default function Leaderboard() {
  const leaderboard = useLoaderData() || [];

  const getRankBadge = (rank) => {
    switch (rank) {
      case 1:
        return <span className="rank-badge rank-1">🥇</span>;
      case 2:
        return <span className="rank-badge rank-2">🥈</span>;
      case 3:
        return <span className="rank-badge rank-3">🥉</span>;
      default:
        return <span className="rank-badge rank-default">#{rank}</span>;
    }
  };

  const getRowClass = (rank) => {
    if (rank === 1) return 'leaderboard-row top-1';
    if (rank === 2) return 'leaderboard-row top-2';
    if (rank === 3) return 'leaderboard-row top-3';
    return 'leaderboard-row';
  };

  return (
    <div className="leaderboard-container">
      <div className="leaderboard-header">
        <h1 className="leaderboard-title">Top Players</h1>
        <p className="leaderboard-subtitle">Top 10 Leaderboard</p>
      </div>

      <div className="leaderboard-card">
        <div className="leaderboard-table-head">
          <span className="col-rank">Rank</span>
          <span className="col-player">Player</span>
          <span className="col-wins">Victories</span>
        </div>

        <div className="leaderboard-list">
          {leaderboard.length > 0 ? (
            leaderboard.map((player, index) => {
              const rank = index + 1;
              const winCount = player.wins ?? player.won ?? 0;

              return (
                <div key={`${player.username}-${index}`} className={getRowClass(rank)}>
                  <div className="col-rank">
                    {getRankBadge(rank)}
                  </div>

                  <div className="col-player">
                    <span className="player-avatar">
                      {player.username?.charAt(0).toUpperCase() || '?'}
                    </span>
                    <span className="player-name">{player.username}</span>
                  </div>

                  <div className="col-wins">
                    <span className="wins-badge">
                      <span className="wins-count">{winCount}</span>
                      <span className="wins-label">{winCount === 1 ? 'win' : 'wins'}</span>
                    </span>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="leaderboard-empty">
              No matches recorded yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}