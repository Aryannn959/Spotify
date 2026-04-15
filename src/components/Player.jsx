import { useEffect, useRef, useState } from "react";
import { useSpotifyContext } from "../context/spotifyContext";
import { FaPause, FaPlay, FaStepForward, FaStepBackward } from "react-icons/fa";
import "./Player.css";

function Player() {
  const { currentSong, isPlaying, dispatch, songs } = useSpotifyContext();
  const audioRef = useRef(null);

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.5);

  // ▶️ Play / Pause sync
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume;

    if (isPlaying) {
      audio.play();
    } else {
      audio.pause();
    }
  }, [isPlaying, currentSong, volume]);

  // ⏱️ Track progress
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => {
      setCurrentTime(audio.currentTime);
      setDuration(audio.duration || 0);
    };

    const handleEnd = () => handleNext();

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("ended", handleEnd);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("ended", handleEnd);
    };
  }, [currentSong]);

  // ▶️ Play / Pause
  function handlePlayPause() {
    if (!currentSong) return;

    if (isPlaying) {
      dispatch({ type: "PAUSE_SONG" });
    } else {
      dispatch({ type: "PLAY_SONG", payload: currentSong });
    }
  }

  // ⏭️ NEXT
  function handleNext() {
    if (!songs?.length || !currentSong) return;

    const index = songs.findIndex((s) => s.id === currentSong.id);
    const nextSong = songs[(index + 1) % songs.length];

    dispatch({ type: "PLAY_SONG", payload: nextSong });
  }

  // ⏮️ PREVIOUS
  function handlePrev() {
    if (!songs?.length || !currentSong) return;

    const index = songs.findIndex((s) => s.id === currentSong.id);
    const prevSong =
      index === 0 ? songs[songs.length - 1] : songs[index - 1];

    dispatch({ type: "PLAY_SONG", payload: prevSong });
  }

  // 🎯 Seek
  function handleSeek(e) {
    const time = e.target.value;
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  }

  // 🔊 Volume
  function handleVolume(e) {
    const vol = e.target.value;
    setVolume(vol);
    audioRef.current.volume = vol;
  }

  // ⏱️ Format time
  function formatTime(time) {
    if (!time) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  }

  if (!currentSong) {
    return <div className="player">No song selected</div>;
  }

  return (
    <div className="player">
      {/* LEFT */}
      <div className="player-song">
        <img src={currentSong.image} alt={currentSong.title} />
        <div>
          <h4>{currentSong.title}</h4>
          <p>{currentSong.artist}</p>
        </div>
      </div>

      {/* CENTER */}
      <div className="player-controls">
        <div className="control-buttons">
          <button onClick={handlePrev}>
            <FaStepBackward />
          </button>

          <button onClick={handlePlayPause}>
            {isPlaying ? <FaPause /> : <FaPlay />}
          </button>

          <button onClick={handleNext}>
            <FaStepForward />
          </button>
        </div>

        <div className="progress-container">
          <span>{formatTime(currentTime)}</span>

          <input
            type="range"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={handleSeek}
          />

          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* RIGHT */}
      <div className="player-volume">
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolume}
        />
      </div>

      <audio ref={audioRef} src={currentSong.audio} />
    </div>
  );
}

export default Player;