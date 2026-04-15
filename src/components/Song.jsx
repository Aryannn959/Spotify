import { useSpotifyContext } from "../context/spotifyContext";
import "./Song.css";
import { FaPlay, FaPause } from "react-icons/fa";

function Song({ song }) {
  
  
  const { currentSong, isPlaying, dispatch } = useSpotifyContext();
  function handlePlayPause() {
    if (currentSong?.id === song.id && isPlaying) {
      dispatch({type:'PAUSE_SONG'})
    }
    else{
        dispatch({type:'PLAY_SONG',payload:song})
    }
  }
  return (
    <div className="song">
      <div className="song-image"><img src={song.image} alt={song.title} /></div>
      <h2>{song.title}</h2>
      <button onClick={handlePlayPause}>
        {currentSong?.id === song.id && isPlaying ? <FaPause /> : <FaPlay />}
      </button>
    </div>
  );
}

export default Song;
