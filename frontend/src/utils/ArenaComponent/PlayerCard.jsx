import userIcon from '../../assets/user.svg'
import './PlayerCard.css'

export default function PlayerCard(props)
{
    return(
        <div className="player-card">
            <img  src={userIcon} alt='usericon' className='user-icon'/>
             <div className="player-info">
                <span>{props.playerName}</span>
                <span>Rank : {props.rank}</span>
                <span>{props.select}</span>
             </div>
        </div>
    )
} 

