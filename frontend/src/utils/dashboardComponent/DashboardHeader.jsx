import { Link } from "react-router-dom";
import { delete_token } from "../../api2";
import BrandLogo from "../../assets/BrandLogo";
import { LogoutIcon, PersonIcon } from "../../assets/DashboardIcons";

export default function DashboardHeader({ username = "TESTUSER" }) {
    return (
        <header className="dash-topbar">
            <Link to="/user" className="dash-brand-link">
                <BrandLogo className="dash-brand-logo" size={36} />
                <span className="dash-brand-text">TicTacToe</span>
            </Link>

            <div className="dash-topbar-actions">
                <div className="dash-user-pill">
                    <span className="dash-user-icon-wrap">
                        <PersonIcon size={18} />
                    </span>
                    <span className="dash-user-name">{username}</span>
                </div>

                <Link
                    to="/"
                    className="dash-logout-btn"
                    onClick={() => delete_token()}
                >
                    <LogoutIcon size={18} />
                    <span>Logout</span>
                </Link>
            </div>
        </header>
    );
}
