import React from "react";
import "./Playlist.css";

const Playlist = ({ playlist, favorites, toggleFavorite, setCurrentSong }) => {
  return (
    <div className="screen-box">
      <h2>My Playlist</h2>

      {playlist.length === 0 && <p>No songs added yet.</p>}

      {playlist.map((song) => {
        const isFav = favorites.find(fav => fav.id === song.id);

        // Set additional classes for specific songs if needed
        const coverClass = 
          song.title === "Forever Star" ? "pl-cover forever-star" :
          song.title === "Spring Snow" ? "pl-cover spring-snow" :
          "pl-cover";

        return (
          <div
            key={song.id}
            className="playlist-item"
            onClick={() => setCurrentSong(song)}
          >
            <img
              src={song.cover}
              alt={song.title}
              className={coverClass}
            />

            <div className="pl-info">
              <h4>{song.title}</h4>
              <p>{song.artist}</p>
            </div>

            <div
              className={`heart-icon ${isFav ? "liked" : ""}`}
              onClick={(e) => {
                e.stopPropagation(); // Prevent changing song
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

export default Playlist;
