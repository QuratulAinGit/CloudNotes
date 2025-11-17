import React, { useState, useRef, useEffect } from "react";
import { FaPlay, FaPause, FaStepForward, FaStepBackward, FaHeart } from "react-icons/fa";
import "./Player.css";

const Player = ({ song, playlist, favorites, toggleFavorite, setCurrentSong }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef(null);

  // Auto play new song
  useEffect(() => {
    if (!song) return;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.load();
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
      setCurrentTime(0);
    }
  }, [song]);

  // Update currentTime for progress bar
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    audio.addEventListener("timeupdate", updateTime);

    return () => audio.removeEventListener("timeupdate", updateTime);
  }, []);

  const handlePlayPause = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const handlePrev = () => {
    if (!playlist) return;
    const currentIndex = playlist.findIndex(s => s.id === song.id);
    const prevIndex = (currentIndex - 1 + playlist.length) % playlist.length;
    setCurrentSong(playlist[prevIndex]);
  };

  const handleNext = () => {
    if (!playlist) return;
    const currentIndex = playlist.findIndex(s => s.id === song.id);
    const nextIndex = (currentIndex + 1) % playlist.length;
    setCurrentSong(playlist[nextIndex]);
  };

  const handleFavorite = () => {
    toggleFavorite(song);
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio) return;
    const seekTime = (e.target.value / 100) * audio.duration;
    audio.currentTime = seekTime;
    setCurrentTime(seekTime);
  };

  const isFav = favorites.find(fav => fav.id === song.id);

  // Format time mm:ss
  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  return (
    <div className="player-panel">
      <div className="cover-photo">
        <img src={song.cover} alt={song.title} />
      </div>

      <div className="song-info">
        <h2>{song.title}</h2>
        <p>{song.artist}</p>
      </div>

      <audio ref={audioRef}>
        <source src={song.src} type="audio/mpeg" />
      </audio>

      {/* Progress Bar */}
      <div className="progress-container">
        <span className="time">{formatTime(currentTime)}</span>
        <input
          type="range"
          min="0"
          max="100"
          value={audioRef.current?.duration ? (currentTime / audioRef.current.duration) * 100 : 0}
          onChange={handleSeek}
        />
        <span className="time">{formatTime(audioRef.current?.duration || 0)}</span>
      </div>

      <div className="player-controls">
        <button onClick={handlePrev}><FaStepBackward /></button>
        <button onClick={handlePlayPause}>
          {isPlaying ? <FaPause /> : <FaPlay />}
        </button>
        <button onClick={handleNext}><FaStepForward /></button>
        <button className="heart-btn" onClick={handleFavorite}>
          <FaHeart color={isFav ? "red" : "gray"} />
        </button>
      </div>
    </div>
  );
};

export default Player;
