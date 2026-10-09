import './Dashboard.css'
import winSvg from '../assets/win.svg'
import lossSvg from '../assets/loss.svg'
import winperSvg from '../assets/winper.svg'
import PlayButton from '../utils/playButton'
import { useLoaderData } from 'react-router-dom'


export default function Dasboard(){

    const loaderData = useLoaderData()


    return(
        <>
          <div className='dashboard'>
            <main className='dashboard-main'>
                <section className='dashboard-stats'>
                    <span>MY PROGRESS</span>
                    <div className='stats'>
                        <img src={winSvg} alt='win'/>
                        <span>WINS</span>
                        <span className='data'>{loaderData.wins}</span>
                    </div>
                    <div className='stats' >
                        <img src={lossSvg}  alt='loss'/>
                        <span>LOSS</span>
                        <span className='data'>{loaderData.loss}</span>
                    </div>
                    <div className='stats'>
                        <img src={winperSvg} alt='win-percent'/>
                        <span>WIN RATE</span>
                        <span className='data'>{loaderData.win_rate}</span>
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