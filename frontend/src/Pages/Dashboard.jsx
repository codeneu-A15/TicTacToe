import './Dashboard.css'
import Navbar from '../utils/navbar'
import winSvg from '../assets/win.svg'
import lossSvg from '../assets/loss.svg'
import winperSvg from '../assets/winper.svg'
import PlayButton from '../utils/playButton'

export default function Dasboard()
{
    return(
        <>
          <div className='dashboard'>
            <Navbar/>
            <main className='dashboard-main'>
                <section className='dashboard-stats'>
                    <span>MY PROGRESS</span>
                    <div className='stats'>
                        <img src={winSvg} alt='win'/>
                        <span>WINS</span>
                        <span className='data'>{5}</span>
                    </div>
                    <div className='stats' >
                        <img src={lossSvg}  alt='loss'/>
                        <span>LOSS</span>
                        <span className='data'>{6}</span>
                    </div>
                    <div className='stats'>
                        <img src={winperSvg} alt='win-percent'/>
                        <span>WIN RATE</span>
                        <span className='data'>{5}</span>
                    </div>
                </section>
                <section className='dashboard-btns'>
                    <PlayButton />
                </section>
            </main>
          </div>
        </>
    )
}