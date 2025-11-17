import React from "react";
import "./SongList.css";

const SongList = ({ songs, currentSong, setCurrentSong, favorites, toggleFavorite }) => {
  // Update songs with correct artist names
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
            {/* Song Cover */}
            <img src={song.cover} alt={song.title} className="song-cover" />

            {/* Song Info */}
            <div className="song-info">
              <div className="song-title">{song.title}</div>
              <div className="artist">{song.artist}</div>
            </div>

            {/* Heart Button */}
            <div 
              className={`heart ${isFav ? "liked" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite(song);
              }}
            >
              {isFav ? "❤️" : "🤍"}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SongList;
