import quickPlay from '../assets/quickMatch.svg'
import './PlayButton.css'

export default function PlayButton() {
    return (
        <button className="play-btn">
            <div className='play-btn-top'>
                <img src={quickPlay} alt="quick-play-btn" />
                <span className='quick-play-top-text'>START QUICK MATCH</span>
            </div>
            <div className='quick-play-bottom'>
                <span className='quick-play-bottom-text'>
                    Find Opponent : ~2min wait
                </span>
            </div>
        </button>
    )
}