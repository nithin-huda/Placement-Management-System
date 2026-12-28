import { Routes, Route } from "react-router-dom";

import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Dashboard from "../pages/Dashboard/Dashboard";

// ================= ADMIN =================
import Admin from "../pages/Admin/Admin";
import AdminDashboard from "../pages/Admin/AdminDashboard";
import AdminProfile from "../pages/Admin/AdminProfile/AdminProfile";
import AdminChangePassword from "../pages/Admin/AdminChangePassword/AdminChangePassword";
import AdminSettings from "../pages/Admin/AdminSettings/AdminSettings";

// ================= STUDENT =================
import Student from "../pages/Student/Student";
import StudentDashboard from "../pages/Student/StudentDashboard";
import StudentProfile from "../pages/Student/StudentProfile/StudentProfile";
import StudentChangePassword from "../pages/Student/StudentChangePassword/StudentChangePassword";
import StudentSettings from "../pages/Student/StudentSettings/StudentSettings";

// ================= RECRUITER =================
import Recruiters from "../pages/Recruiters/Recruiters";
import RecruiterDashboard from "../pages/Recruiters/RecruiterDashboard";
import RecruiterProfile from "../pages/Recruiters/RecruiterProfile/RecruiterProfile";
import RecruiterChangePassword from "../pages/Recruiters/RecruiterChangePassword/RecruiterChangePassword";
import RecruiterSettings from "../pages/Recruiters/RecruiterSettings/RecruiterSettings";

// ================= COLLEGE =================
import College from "../pages/College/College";
import CollegeDashboard from "../pages/College/CollegeDashboard";
import CollegeProfile from "../pages/College/CollegeProfile/CollegeProfile";
import CollegeChangePassword from "../pages/College/CollegeChangePassword/CollegeChangePassword";
import CollegeSettings from "../pages/College/CollegeSettings/CollegeSettings";

// ================= PLACEMENT =================
import Placement from "../pages/Placement/Placement";
import PlacementDashboard from "../pages/Placement/PlacementDashboard";
import PlacementProfile from "../pages/Placement/PlacementProfile/PlacementProfile";
import PlacementChangePassword from "../pages/Placement/PlacementChangePassword/PlacementChangePassword";
import PlacementSettings from "../pages/Placement/PlacementSettings/PlacementSettings";

// ================= USER =================
import User from "../pages/User/User";
import UserDashboard from "../pages/User/UserDashboard";
import UserProfile from "../pages/User/UserProfile/UserProfile";
import UserChangePassword from "../pages/User/UserChangePassword/UserChangePassword";
import UserSettings from "../pages/User/UserSettings/UserSettings";

// ================= OTHER =================
import Certificate from "../pages/Certificate/Certificate";
import AboutPlacement from "../pages/AboutPlacement/AboutPlacement";
import TrainingPrograms from "../pages/TrainingPrograms/TrainingPrograms";
import PlacementDrives from "../pages/PlacementDrives/PlacementDrives";
import PlacementReports from "../pages/PlacementReports/PlacementReports";
import UpcomingEvents from "../pages/UpcomingEvents/UpcomingEvents";
import SuccessStories from "../pages/SuccessStories/SuccessStories";
import Gallery from "../pages/Gallery/Gallery";
import ContactPlacement from "../pages/ContactPlacement/ContactPlacement";
import ActivityLog from "../pages/ActivityLog/ActivityLog";

// ================= LAYOUTS =================
import AdminLayout from "../layouts/AdminLayout";
import StudentLayout from "../layouts/StudentLayout";
import RecruiterLayout from "../layouts/RecruiterLayout";
import CollegeLayout from "../layouts/CollegeLayout";
import PlacementLayout from "../layouts/PlacementLayout";
import UserLayout from "../layouts/UserLayout";

function AppRoutes() {
  return (
    <Routes>

      {/* Authentication */}
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

     {/* ================= ADMIN ================= */}

<Route element={<AdminLayout />}>
  <Route path="/dashboard" element={<Dashboard />} />
</Route>

<Route path="/admin-dashboard" element={<AdminDashboard />} />

<Route path="/admin" element={<Admin />} />
<Route path="/users" element={<User />} />
<Route path="/students" element={<Student />} />
<Route path="/colleges" element={<College />} />
<Route path="/placements" element={<Placement />} />
<Route path="/certificates" element={<Certificate />} />
<Route path="/recruiters" element={<Recruiters />} />

<Route path="/admin-profile" element={<AdminProfile />} />
<Route
  path="/admin-change-password"
  element={<AdminChangePassword />}
/>
<Route
  path="/admin-settings"
  element={<AdminSettings />}
/>

      {/* ================= STUDENT ================= */}

      <Route element={<StudentLayout />}>
        <Route
          path="/student-dashboard"
          element={<StudentDashboard />}
        />

        <Route
          path="/student-profile"
          element={<StudentProfile />}
        />

        <Route
          path="/student-placements"
          element={<Placement />}
        />

        <Route
          path="/student-certificates"
          element={<Certificate />}
        />

        <Route
          path="/student-change-password"
          element={<StudentChangePassword />}
        />

        <Route
          path="/student-settings"
          element={<StudentSettings />}
        />

        <Route
          path="/activity-log"
          element={<ActivityLog />}
        />

        <Route
          path="/success-stories"
          element={<SuccessStories />}
        />
      </Route>
            {/* ================= RECRUITER ================= */}

      <Route element={<RecruiterLayout />}>
        <Route
          path="/recruiter-dashboard"
          element={<RecruiterDashboard />}
        />

        <Route
          path="/recruiter-profile"
          element={<RecruiterProfile />}
        />

        <Route
          path="/recruiter-change-password"
          element={<RecruiterChangePassword />}
        />

        <Route
          path="/recruiter-settings"
          element={<RecruiterSettings />}
        />

        <Route
          path="/placement-drives"
          element={<PlacementDrives />}
        />

        <Route
          path="/placement-reports"
          element={<PlacementReports />}
        />
      </Route>

      {/* ================= COLLEGE ================= */}

      <Route element={<CollegeLayout />}>
        <Route
          path="/college-dashboard"
          element={<CollegeDashboard />}
        />

        <Route
          path="/college-profile"
          element={<CollegeProfile />}
        />

        <Route
          path="/college-change-password"
          element={<CollegeChangePassword />}
        />

        <Route
          path="/college-settings"
          element={<CollegeSettings />}
        />

        <Route
          path="/training-programs"
          element={<TrainingPrograms />}
        />
      </Route>

      {/* ================= PLACEMENT ================= */}

      <Route element={<PlacementLayout />}>
        <Route
          path="/placement-dashboard"
          element={<PlacementDashboard />}
        />

        <Route
          path="/placement-profile"
          element={<PlacementProfile />}
        />

        <Route
          path="/placement-change-password"
          element={<PlacementChangePassword />}
        />

        <Route
          path="/placement-settings"
          element={<PlacementSettings />}
        />

        <Route
          path="/upcoming-events"
          element={<UpcomingEvents />}
        />

        <Route
          path="/gallery"
          element={<Gallery />}
        />

        <Route
          path="/contact-placement"
          element={<ContactPlacement />}
        />
      </Route>

      {/* ================= USER ================= */}

      <Route element={<UserLayout />}>
        <Route
          path="/user-dashboard"
          element={<UserDashboard />}
        />

        <Route
          path="/user-profile"
          element={<UserProfile />}
        />

        <Route
          path="/user-change-password"
          element={<UserChangePassword />}
        />

        <Route
          path="/user-settings"
          element={<UserSettings />}
        />

        <Route
          path="/about-placement"
          element={<AboutPlacement />}
        />
      </Route>

    </Routes>
  );
}

export default AppRoutes;