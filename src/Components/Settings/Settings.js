import React, { useState } from "react";
import { FaCog, FaBell } from "react-icons/fa";
import "./Settings.css";

const Settings = ({ themeMode, setThemeMode }) => {
  const [selectedTheme, setSelectedTheme] = useState(themeMode);
  const [notifications, setNotifications] = useState(true);

  const handleSave = () => {
    setThemeMode(selectedTheme);
    alert("Settings saved!");
  };

  return (
    <div className="panel-card">
      <h2><FaCog /> Settings</h2>

      <div className="setting-item">
        <label>
          Theme:
        </label>
        <select value={selectedTheme} onChange={(e) => setSelectedTheme(e.target.value)}>
          <option value="light">🌞 Light</option>
          <option value="dark">🌙 Dark</option>
        </select>
      </div>

      <div className="setting-item">
        <label>
          <FaBell /> Enable Notifications
          <input 
            type="checkbox" 
            checked={notifications} 
            onChange={() => setNotifications(!notifications)} 
          />
        </label>
      </div>

      <button className="save-btn" onClick={handleSave}>
        Save Changes
      </button>
    </div>
  );
};

export default Settings;
