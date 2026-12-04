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

    const username = loaderData?.username || "TESTUSER";
    const wins = loaderData?.wins ?? 0;
    const loss = loaderData?.loss ?? 0;
    const winRate = Math.round(loaderData?.win_rate ?? 0);

    return (
        <div className="dash-page">
            <AuthBgPattern />

            <div className="dash-shell">
                <DashboardHeader username={username} />

                <main className="dash-grid">
                    <div className="dash-col-left">
                        <MyProgress wins={wins} loss={loss} winRate={winRate} />
                        <History matches={loaderData?.history} />
                    </div>

                    <div className="dash-col-right">
                        <ActiveRooms initialRooms={loaderData?.rooms} />
                        <LeaderBoard rows={loaderData?.leaderboard} />
                    </div>
                </main>
            </div>
        </div>
    );
}
