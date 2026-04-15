import { useEffect } from "react";
import "./MainContent.css";
import getSongs from "../utils/getSongs.js";
import { useSpotifyContext } from "../context/spotifyContext.js";
import Song from "./Song.jsx";

function MainContent() {
  const { dispatch, songs } = useSpotifyContext();
  
  useEffect(() => {
    async function loadSongs() {
      const data = await getSongs();
      dispatch({ type: "SET_SONGS", payload: data });
    }
    loadSongs();
  }, []);
  return (
    <div className="main-content">
      <div className="main-navbar">
        <h2>Good Evening</h2>
      </div>
      <div className="songs">
        {songs?.map((song)=>(
          <Song song={song} key={song.id}/>
        ))}
      </div>
    </div>
  );
}

export default MainContent;
