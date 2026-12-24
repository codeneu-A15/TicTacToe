import { useId } from "react";


export default function LeaderBoard({ rows = [] }) {
  const leaderboardHeadingId = useId();

  return (
    <section>
      <article className="dash-card dash-card--compact-gap">
        <header className="dash-card-header">
          <h2 id={leaderboardHeadingId} className="dash-card-title">
            LEADERBOARD
          </h2>
          <span className="dash-card-subtitle">Top players</span>
        </header>

        <div
          tabIndex={0}
          role="region"
          aria-labelledby={leaderboardHeadingId}
          className="dash-table-wrap"
        >
          <table className="dash-table">
            <thead>
              <tr>
                <th scope="col">Rank</th>
                <th scope="col">Player</th>
                <th scope="col" className="dash-cell-right">
                  Wins
                </th>
                <th scope="col" className="dash-cell-right">
                  Win Rate
                </th>
              </tr>
            </thead>
            <tbody>
              {!rows.length ? <tr><td colSpan={4}>Data currently not available</td></tr> : rows.map((row, index) => {
                const rank = index + 1;
                const player = row.username;
                return (
                  <tr key={`${player}-${rank}`}>
                    <td className="dash-rank-cell">#{rank}</td>
                    <td className="dash-player-cell">{player}</td>
                    <td className="dash-num-cell dash-cell-right">
                      {row.wins}
                    </td>
                    <td className="dash-num-cell dash-cell-right">
                      %{row.win_rate}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </article>
    </section>
  );
}
