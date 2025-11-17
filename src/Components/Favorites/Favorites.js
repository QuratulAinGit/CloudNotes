import React from "react";
import "./Favorites.css";

const Favorites = ({ favorites, setCurrentSong }) => {
  if(favorites.length === 0) return <p>No favorites yet.</p>;

  return (
    <div className="screen-box">
      <h2>Favorites</h2>
      {favorites.map(song => (
        <div 
          key={song.id} 
          className="fav-item"
          onClick={()=>setCurrentSong(song)}
        >
          <img src={song.cover} alt={song.title} className="fav-cover" />
          <div>
            <h4>{song.title}</h4>
            <p>{song.artist}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Favorites;
