

function getOutcomeClass(outcome) {
    if (outcome === "WIN") return "dash-outcome-pill dash-outcome-pill--win";
    if (outcome === "LOSS") return "dash-outcome-pill dash-outcome-pill--loss";
    return "dash-outcome-pill dash-outcome-pill--draw";
}


export default function History({ matches = null }) {
    return (
        <section>
            <article className="dash-card dash-card--compact-gap">
                <header className="dash-card-header">
                    <h2 className="dash-card-title">HISTORY</h2>
                    <span className="dash-card-subtitle">Recent matches</span>
                </header>

                <div className="dash-history-list">
                    {!matches?.length ? "No matches played" : matches.map((item) => (
                        <div key={item.id ?? item.match_id} className="dash-history-item">
                            <div className="dash-history-meta">
                                <span className="dash-history-opponent">
                                    vs {item.opponent ?? `Match #${item.match_id}`}
                                </span>
                                <span className="dash-history-time">
                                    {item.time ?? item.status}
                                </span>
                            </div>
                            <span className={getOutcomeClass(item.outcome ?? item.status)}>
                                {item.outcome ?? item.status}
                            </span>
                        </div>
                    ))}
                </div>
            </article>
        </section>
    );
}