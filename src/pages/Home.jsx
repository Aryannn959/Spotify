import './Home.css'
import Sidebar from '../components/Sidebar.jsx'
import MainContent from '../components/MainContent.jsx'
import Player from '../components/Player.jsx'

function Home() {
  return (
    <div className='home'>
        <Sidebar/>
        <MainContent/>
        <Player/>
      
    </div>
  )
}

export default Home
