import { NavLink } from "react-router-dom"
import './navBar.css'
import user from '../assets/user.svg'


export default function Navbar({props}) {
    return (
        <nav className="navbar">
            <div className="nav-title">
                TIC TAC TOE <span>HUB</span>
            </div>

            <div className="nav-links">

                <NavLink
                    to="/u/dashboard"
                    className=
                    {({ isActive }) => isActive ? `nav-link active` : `nav-link`}>
                    Dashboard
                </NavLink>

                <NavLink
                    to="/u/history"
                    className=
                    {({ isActive }) => isActive ? `nav-link active` : `nav-link`}>
                    History
                </NavLink>

                <NavLink
                    to="/u/leaderboard"
                    className=
                    {({ isActive }) => isActive ? `nav-link active` : `nav-link`}>
                    Leaderboard
                </NavLink>
                
            </div>

            <div className="user-box">
                <img src={user} alt="user profile pic" className="user-pic" />
                <p className="user-name">{props.username}</p>
            </div>

        </nav>
    )
}