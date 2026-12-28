import { useState } from "react";
import "./RecruiterSettings.css";

const RecruiterSettings = () => {
  const [notifications, setNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const handleSave = () => {
    alert("Recruiter settings saved successfully!");
  };

  return (
    <div className="recruiter-settings-container">
      <div className="recruiter-settings-card">

        <h2>Recruiter Settings</h2>
        <p>Manage your recruiter account preferences.</p>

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

export default RecruiterSettings;