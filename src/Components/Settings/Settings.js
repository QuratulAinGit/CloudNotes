import React, { useState } from "react";
import "./Settings.css";

const Settings = ({ themeMode, setThemeMode }) => {
  const [selectedTheme, setSelectedTheme] = useState(themeMode);
  const [notifications, setNotifications] = useState(true);

  const handleSave = () => {
    setThemeMode(selectedTheme); // <- yaha App.js ka state update hoga
    alert("Settings saved!");
  };

  return (
    <div className="panel-card">
      <h2>Settings</h2>

      <div className="setting-item">
        <label>Theme:</label>
        <select value={selectedTheme} onChange={(e) => setSelectedTheme(e.target.value)}>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </div>

      <div className="setting-item">
        <label>
          <input 
            type="checkbox" 
            checked={notifications} 
            onChange={() => setNotifications(!notifications)} 
          />
          Enable Notifications
        </label>
      </div>

      <button className="save-btn" onClick={handleSave}>Save Changes</button>
    </div>
  );
};

export default Settings;
