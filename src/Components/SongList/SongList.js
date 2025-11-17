import React from "react";
import { FaHeart } from "react-icons/fa";
import "./SongList.css";

const SongList = ({ songs, currentSong, setCurrentSong, favorites, toggleFavorite }) => {
  const updatedSongs = songs.map(song => {
    if (song.title === "Blue") return { ...song, artist: "Yung Kai" };
    if (song.title === "Forever Star") return { ...song, artist: "Zhang Yi Hao" };
    if (song.title === "Spring Snow") return { ...song, artist: "Kwon Jung Yeol" };
    return song;
  });

  return (
    <div className="playlist-panel">
      <h3>Playlist</h3>

      {updatedSongs.map(song => {
        const isFav = favorites.find(fav => fav.id === song.id);

        return (
          <div 
            key={song.id} 
            className={`song-item ${currentSong.id === song.id ? "active" : ""}`} 
            onClick={() => setCurrentSong(song)}
          >
            <img src={song.cover} alt={song.title} className="song-cover" />

            <div className="song-info">
              <div className="song-title">{song.title}</div>
              <div className="song-artist">{song.artist}</div>
            </div>

            <div 
              className="heart"
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite(song);
              }}
            >
              <FaHeart color={isFav ? "#ff6b81" : "#ccc"} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SongList;
