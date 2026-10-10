import './Lobby.css'

export default function Lobby()
{
    return(
        <main className="lobby-container">
            <header className="lobby-header">
                <div>
                    <p className="lobby-kicker">GAME LOBBY</p>
                    <h1 className="lobby-title">Find your next opponent</h1>
                    <p className="lobby-subtitle">
                        Join an active match or create a new game to get started.
                    </p>
                </div>
                <div className="lobby-online">
                    <span className="online-dot" />
                    <span>12 players online</span>
                </div>
            </header>

            <div className="lobby-grid">
                <section className="matches-panel" aria-labelledby="active-matches-title">
                    <div className="panel-heading">
                        <div>
                            <p className="section-kicker">AVAILABLE NOW</p>
                            <h2 id="active-matches-title">Active matches</h2>
                        </div>
                        <span className="match-count">3 OPEN</span>
                    </div>

                    <div className="match-list">
                        <article className="match-card">
                            <div className="match-player">
                                <span className="player-avatar avatar-purple">A</span>
                                <div>
                                    <h3>Alex Morgan</h3>
                                    <p>Ranked match</p>
                                </div>
                            </div>
                            <div className="match-meta">
                                <span className="match-symbol">X</span>
                                <span className="match-separator">VS</span>
                                <span className="match-symbol match-symbol-muted">?</span>
                            </div>
                            <button className="join-button" type="button">Join match</button>
                        </article>

                        <article className="match-card">
                            <div className="match-player">
                                <span className="player-avatar avatar-blue">J</span>
                                <div>
                                    <h3>Jordan Lee</h3>
                                    <p>Casual match</p>
                                </div>
                            </div>
                            <div className="match-meta">
                                <span className="match-symbol">O</span>
                                <span className="match-separator">VS</span>
                                <span className="match-symbol match-symbol-muted">?</span>
                            </div>
                            <button className="join-button" type="button">Join match</button>
                        </article>

                        <article className="match-card">
                            <div className="match-player">
                                <span className="player-avatar avatar-orange">S</span>
                                <div>
                                    <h3>Sam Rivera</h3>
                                    <p>Casual match</p>
                                </div>
                            </div>
                            <div className="match-meta">
                                <span className="match-symbol">X</span>
                                <span className="match-separator">VS</span>
                                <span className="match-symbol match-symbol-muted">?</span>
                            </div>
                            <button className="join-button" type="button">Join match</button>
                        </article>
                    </div>
                </section>

                <aside className="create-panel">
                    <div className="create-icon" aria-hidden="true">+</div>
                    <p className="section-kicker">PLAY YOUR WAY</p>
                    <h2>Create a game</h2>
                    <p>
                        Start a new match and wait for an opponent to join your lobby.
                    </p>
                    <button className="create-button" type="button">Create game</button>
                </aside>
            </div>
        </main>
    )
}