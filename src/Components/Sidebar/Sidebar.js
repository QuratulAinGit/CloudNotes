import React from "react";
import { FaMusic, FaHeart, FaCompactDisc, FaCog } from "react-icons/fa";
import "./Sidebar.css";

const Sidebar = ({ activePage, setActivePage }) => (
  <div className="sidebar">
    <div className="sidebar-logo">🎵 CloudNotes</div>
    <div className="sidebar-menu">
      <button 
        className={activePage==="songlist"?"active-btn":""} 
        onClick={()=>setActivePage("songlist")}
      ><FaMusic /> SongList</button>

      <button 
        className={activePage==="favorites"?"active-btn":""} 
        onClick={()=>setActivePage("favorites")}
      ><FaHeart /> Favorites</button>

      <button 
        className={activePage==="library"?"active-btn":""} 
        onClick={()=>setActivePage("library")}
      ><FaCompactDisc /> Library</button>

      <button 
        className={activePage==="settings"?"active-btn":""} 
        onClick={()=>setActivePage("settings")}
      ><FaCog /> Settings</button>
    </div>
  </div>
);

export default Sidebar;
