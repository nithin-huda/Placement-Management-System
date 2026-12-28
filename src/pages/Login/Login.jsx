import "./Login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserGraduate, FaEye, FaEyeSlash } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { motion } from "framer-motion";
import { loginUser } from "../../services/LoginService";

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    console.log("Role:", role);

    if (role.trim() === "") {
      alert("Please select a login role");
      return;
    }

    if (username.trim() === "") {
      alert("Please enter username");
      return;
    }

    if (password.trim() === "") {
      alert("Please enter password");
      return;
    }

    try {
      const response = await loginUser({
        role: role,
        username: username.trim(),
        password: password.trim(),
      });

      if (response.data.success) {
       localStorage.setItem(
  "user",
  JSON.stringify({
    userId: response.data.userId,
    username: username.trim(),
    role: response.data.role,
  })
);

        switch (response.data.role.toUpperCase()) {
          case "ADMIN":
            navigate("/dashboard");
            break;

          case "STUDENT":
            navigate("/student-dashboard");
            break;

          case "RECRUITER":
            navigate("/recruiter-dashboard");
            break;

          case "COLLEGE":
            navigate("/college-dashboard");
            break;

          case "PLACEMENT":
            navigate("/placement-dashboard");
            break;

          case "USER":
            navigate("/user-dashboard");
            break;

          default:
            alert("Invalid User Role");
        }
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error(error);
      alert(
        "Unable to connect to the backend server.\n\n" +
        "Start the API on http://localhost:8080, or set VITE_API_BASE_URL to your backend URL."
      );
    }
  };

  return (
    <div className="login-container">
      <motion.div
        className="login-card"
        initial={{ opacity: 0, scale: 0.8, y: 80 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <FaUserGraduate className="logo" />

        <h1>Placement Management System</h1>
        <p>Welcome Back</p>

        <div className="input-box">
          <select
            value={role}
            onChange={(e) => {
              console.log("Selected:", e.target.value);
              setRole(e.target.value);
            }}
          >
            <option value="">Select Login Role</option>
            <option value="ADMIN">Admin</option>
            <option value="STUDENT">Student</option>
            <option value="RECRUITER">Recruiter</option>
            <option value="COLLEGE">College</option>
            <option value="PLACEMENT">Placement</option>
            <option value="USER">User</option>
          </select>
        </div>

        <div className="input-box">
          <MdEmail className="icon" />
          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="input-box">
          <RiLockPasswordFill className="icon" />
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <span
            className="eye-icon"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <button type="button" onClick={handleLogin}>
          LOGIN
        </button>

        <p style={{ marginTop: "20px", textAlign: "center" }}>
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            style={{
              color: "#2563eb",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Register
          </span>
        </p>
      </motion.div>
    </div>
  );
}

export default Login;