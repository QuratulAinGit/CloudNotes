import React from "react";
import { FaHeart } from "react-icons/fa";
import "./Favorites.css";

const Favorites = ({ favorites, setCurrentSong }) => {
  if (!favorites || favorites.length === 0)
    return <p style={{ textAlign: "center", color: "#555" }}>No favorites yet.</p>;

  return (
    <div className="library-screen">
      <h2 style={{ marginBottom: "10px", color: "#222" }}>Favorites</h2>
      {favorites.map((song) => (
        <div
          key={song.id}
          className="fav-item"
          onClick={() => setCurrentSong(song)}
        >
          <img src={song.cover} alt={song.title} className="fav-cover" />
          <div className="fav-info">
            <h4>{song.title}</h4>
            <p>{song.artist}</p>
          </div>
          <div className="fav-actions">
            <button><FaHeart /></button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Favorites;
