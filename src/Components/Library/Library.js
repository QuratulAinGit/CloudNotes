import React from "react";
import "./Library.css";

const Library = ({ songs, setCurrentSong }) => {
  return (
    <div className="library-screen">
      <h2 className="lib-title">All Songs Library</h2>
      {songs.map((song) => (
        <div
          key={song.id}
          className="library-item"
          onClick={() => setCurrentSong(song)}
        >
          <img src={song.cover} alt={song.title} className="lib-cover" />
          <div className="lib-info">
            <h4>{song.title}</h4>
            <p>{song.artist}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Library;
