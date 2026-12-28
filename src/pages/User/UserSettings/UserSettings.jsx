import { useState } from "react";
import "./UserSettings.css";

const UserSettings = () => {
  const [notifications, setNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const handleSave = () => {
    alert("User settings saved successfully!");
  };

  return (
    <div className="user-settings-container">
      <div className="user-settings-card">

        <h2>User Settings</h2>
        <p>Manage your user account preferences.</p>

        <div className="setting-row">
          <div>
            <h4>Notifications</h4>
            <span>Enable system notifications</span>
          </div>

          <input
            type="checkbox"
            checked={notifications}
            onChange={() => setNotifications(!notifications)}
          />
        </div>

        <div className="setting-row">
          <div>
            <h4>Email Alerts</h4>
            <span>Receive updates by email</span>
          </div>

          <input
            type="checkbox"
            checked={emailAlerts}
            onChange={() => setEmailAlerts(!emailAlerts)}
          />
        </div>

        <div className="setting-row">
          <div>
            <h4>Dark Mode</h4>
            <span>Enable dark appearance</span>
          </div>

          <input
            type="checkbox"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
          />
        </div>

        <button onClick={handleSave}>
          Save Settings
        </button>

      </div>
    </div>
  );
};

export default UserSettings;