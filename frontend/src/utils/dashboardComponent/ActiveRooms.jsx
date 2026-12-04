import { useId, useState } from "react";
import {
    GamepadIcon,
    PlusCircleIcon,
    SearchIcon,
} from "../../assets/DashboardIcons";



function generateRoomCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";
    for (let i = 0; i < 5; i += 1) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
}

export default function ActiveRooms({ initialRooms = null }) {
    const [rooms, setRooms] = useState(initialRooms);
    const [searchQuery, setSearchQuery] = useState("");
    const roomSearchId = useId();

    const normalizedQuery = searchQuery.trim().toUpperCase().replace("#", "");
    const visibleRooms = normalizedQuery
        ? rooms.filter((room) => room.code.includes(normalizedQuery))
        : rooms;

    const handleCreateRoom = () => {
        const code = generateRoomCode();
        setRooms((prev) => [
            { code, players: "1/2 Players", full: false, isNew: true },
            ...prev,
        ]);
    };

    return (
        <section>
            <article className="dash-card">
                <header className="dash-card-header">
                    <div className="dash-rooms-heading">
                        <span className="dash-rooms-icon-badge">
                            <GamepadIcon size={20} />
                        </span>
                        <div className="dash-rooms-title-stack">
                            <h2 className="dash-card-title">ACTIVE ROOMS</h2>
                            <p className="dash-card-subtitle">
                                Join a room by code or host your own match
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="dash-create-room-btn"
                        onClick={handleCreateRoom}
                    >
                        <PlusCircleIcon size={20} />
                        <span>Create Room</span>
                    </button>
                </header>

                <label htmlFor={roomSearchId} className="dash-search-label">
                    <span className="dash-sr-only">Search by room code</span>
                    <span className="dash-search-icon">
                        <SearchIcon size={20} />
                    </span>
                    <input
                        id={roomSearchId}
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        autoCorrect="off"
                        autoCapitalize="characters"
                        spellCheck={false}
                        placeholder="Search by room code (e.g. X7K9P)"
                        className="dash-search-input"
                    />
                </label>

                <div className="dash-rooms-grid">
                    {visibleRooms.length > 0 ? (
                        visibleRooms.map((room) => (
                            <div
                                key={room.code}
                                className={
                                    room.isNew
                                        ? "dash-room-card dash-room-card--new"
                                        : "dash-room-card"
                                }
                            >
                                <div className="dash-room-info">
                                    <span className="dash-room-code">
                                        ROOM #{room.code}
                                    </span>
                                    <span className="dash-room-players">
                                        {room.players}
                                    </span>
                                </div>
                                <button
                                    type="button"
                                    disabled={room.full}
                                    className="dash-join-btn"
                                >
                                    {room.full ? "Full" : "Join"}
                                </button>
                            </div>
                        ))
                    ) : (
                        <p className="dash-empty-state">
                            No rooms match &ldquo;{searchQuery}&rdquo;.
                        </p>
                    )}
                </div>
            </article>
        </section>
    );
}
