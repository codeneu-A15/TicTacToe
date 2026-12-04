import { PercentIcon, SkullIcon, TrophyIcon } from "../../assets/DashboardIcons";

export default function MyProgress({ wins = 0, loss = 0, winRate = 0 }) {
    const stats = [
        {
            id: "wins",
            label: "WINS",
            value: wins,
            badgeClass: "dash-stat-badge dash-stat-badge--gold",
            Icon: TrophyIcon,
        },
        {
            id: "loss",
            label: "LOSS",
            value: loss,
            badgeClass: "dash-stat-badge dash-stat-badge--plum",
            Icon: SkullIcon,
        },
        {
            id: "win-rate",
            label: "WIN RATE",
            value: `${winRate}%`,
            badgeClass: "dash-stat-badge dash-stat-badge--primary",
            Icon: PercentIcon,
        },
    ];

    return (
        <section>
            <article className="dash-card">
                <header className="dash-card-header">
                    <h1 className="dash-card-title">MY PROGRESS</h1>
                </header>

                <div className="dash-stats-list">
                    {stats.map(({ id, label, value, badgeClass, Icon }) => (
                        <div key={id} className="dash-stat-row">
                            <div className="dash-stat-left">
                                <span className={badgeClass}>
                                    <Icon size={20} />
                                </span>
                                <span className="dash-stat-label">{label}</span>
                            </div>
                            <span className="dash-stat-value">{value}</span>
                        </div>
                    ))}
                </div>
            </article>
        </section>
    );
}
