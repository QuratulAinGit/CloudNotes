import React, { useState } from "react";
import Header from "./Components/Header/Header";
import Footer from "./Components/Footer/Footer";
import Sidebar from "./Components/Sidebar/Sidebar";
import Player from "./Components/Player/Player";
import SongList from "./Components/SongList/SongList";
import Playlist from "./Components/Playlist/Playlist";
import Favorites from "./Components/Favorites/Favorites";
import Library from "./Components/Library/Library";
import Settings from "./Components/Settings/Settings";
import "./App.css";

const songsData = [
  { 
    id: 1, 
    title: "Blue", 
    artist: "Yung Kai", 
    duration: "3:45", 
    src: "/songs/song1.mp3",
    cover: "/images/blue.webp",
    theme: { light: "#caf0f8", dark: "#48cae4" } 
  },
  { 
    id: 2, 
    title: "Spring Snow", 
    artist: "Kwon Jung Yeol", 
    duration: "4:02", 
    src: "/songs/song2.mp3",
    cover: "/images/springsnow.webp",
    theme: { light: "#ffd6e0", dark: "#ff85a1" } 
  },
  { 
    id: 3, 
    title: "Forever Star", 
    artist: "Zhang Yi Hao", 
    duration: "3:30", 
    src: "/songs/song3.mp3",
    cover: "/images/foreverstar.webp",
    theme: { light: "#d6f5d6", dark: "#4db84d" } 
  },
];

function App() {
  const [currentSong, setCurrentSong] = useState(songsData[0]);
  const [favorites, setFavorites] = useState([]);
  const [activePage, setActivePage] = useState("songlist");
  const [themeMode, setThemeMode] = useState("light");

  const toggleFavorite = (song) => {
    setFavorites(prev =>
      prev.find(fav => fav.id === song.id)
        ? prev.filter(fav => fav.id !== song.id)
        : [...prev, song]
    );
  };

  const getBackgroundColor = () => {
    return themeMode === "light" ? currentSong.theme.light : currentSong.theme.dark;
  };

  const renderPage = () => {
    switch(activePage) {
      case "playlist":
        return <Playlist playlist={favorites} setCurrentSong={setCurrentSong} />;
      case "favorites":
        return <Favorites favorites={favorites} setCurrentSong={setCurrentSong} />;
      case "library":
        return <Library songs={songsData} setCurrentSong={setCurrentSong} />;
      case "settings":
        return <Settings themeMode={themeMode} setThemeMode={setThemeMode} />;
      default:
        return (
          <SongList 
            songs={songsData} 
            currentSong={currentSong} 
            setCurrentSong={setCurrentSong} 
            favorites={favorites} 
            toggleFavorite={toggleFavorite} 
          />
        );
    }
  };

  return (
    <div className="app" style={{ backgroundColor: getBackgroundColor() }}>
      <Header />
      <div className="main-layout">
        <Sidebar activePage={activePage} setActivePage={setActivePage} />
        <div className="content-panel">
          {renderPage()}
          <div className="player-container">
            <Player 
              song={currentSong} 
              playlist={songsData} 
              favorites={favorites} 
              toggleFavorite={toggleFavorite} 
              setCurrentSong={setCurrentSong} 
            />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default App;
