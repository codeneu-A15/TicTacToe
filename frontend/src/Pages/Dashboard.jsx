import { useLoaderData } from "react-router-dom";
import AuthBgPattern from "../assets/AuthBgPattern";
import ActiveRooms from "../utils/dashboardComponent/ActiveRooms";
import DashboardHeader from "../utils/dashboardComponent/DashboardHeader";
import History from "../utils/dashboardComponent/History";
import LeaderBoard from "../utils/dashboardComponent/LeaderBoard";
import MyProgress from "../utils/dashboardComponent/MyProgress";
import "./Dashboard.css";

export default function Dashboard() {
    const loaderData = useLoaderData();

    const username = loaderData?.user_info?.username || "user";
    const wins = loaderData?.player_stats?.wins ?? 0;
    const loss = loaderData?.player_stats?.loss ?? 0
    const winRate = loaderData?.player_stats?.win_rate ?? 0;

    return (
        <div className="arcade-page dash-page">
            <AuthBgPattern />

            <div className="dash-shell">
                <DashboardHeader username={username} />

                <main className="dash-grid">
                    <div className="dash-col-left">
                        <MyProgress wins={wins} loss={loss} winRate={winRate} />
                        <History matches={loaderData?.match_history} />
                    </div>

                    <div className="dash-col-right">
                        <ActiveRooms active_match={loaderData?.active_match} />
                        <LeaderBoard rows={loaderData?.leaderboard_data } />
                    </div>
                </main>
            </div>
        </div>
    );
}
