import React, { useRef, useState, useEffect } from "react";
import "./Player.css";

const Player = ({ currentSong, nextSong, favorites, toggleFavorite }) => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    audioRef.current.volume = volume;
  }, [volume, currentSong]);

  const togglePlay = () => {
    if (isPlaying) audioRef.current.pause();
    else audioRef.current.play();
    setIsPlaying(!isPlaying);
  };

  const skipForward = () => audioRef.current.currentTime += 10;
  const skipBackward = () => audioRef.current.currentTime -= 10;
  const increaseVolume = () => setVolume(prev => Math.min(prev + 0.1, 1));
  const decreaseVolume = () => setVolume(prev => Math.max(prev - 0.1, 0));
  const handleProgress = () => setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100);
  const setProgressBar = e => {
    const width = e.target.clientWidth;
    const clickX = e.nativeEvent.offsetX;
    const duration = audioRef.current.duration;
    audioRef.current.currentTime = (clickX / width) * duration;
  };

  return (
    <div className="player-panel">
      <div className="cover-photo">
        <img src={currentSong.cover} alt={currentSong.title} />
      </div>
      <div className="song-info">
        <h2>{currentSong.title} {favorites.find(fav => fav.id === currentSong.id) && "❤️"}</h2>
        <h4>{currentSong.artist}</h4>
      </div>

      <div className="controls">
        <button onClick={skipBackward}>⏪</button>
        <button onClick={togglePlay}>{isPlaying ? "⏸️" : "▶️"}</button>
        <button onClick={skipForward}>⏩</button>
      </div>

      <div className="volume-controls">
        <button onClick={decreaseVolume}>🔉</button>
        <span>{Math.round(volume * 100)}%</span>
        <button onClick={increaseVolume}>🔊</button>
      </div>

      <div className="progress-bar" onClick={setProgressBar}>
        <div className="progress" style={{ width: `${progress}%` }}></div>
      </div>

      <audio ref={audioRef} src={currentSong.src} onTimeUpdate={handleProgress}></audio>

      <div className="next-song">
        <h5>Next Up:</h5>
        <p>{nextSong.title} - {nextSong.artist}</p>
      </div>
    </div>
  );
};

export default Player;
