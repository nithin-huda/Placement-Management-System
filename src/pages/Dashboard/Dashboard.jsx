import "./Dashboard.css";

import DashboardHeader from "./DashboardHeader";
import LiveClock from "./LiveClock";
import StatisticsCards from "./StatisticsCards";
import AnalyticsChart from "./AnalyticsChart";
import KPISection from "./KPISection";
import ExecutiveSummary from "./ExecutiveSummary";
import QuickActions from "./QuickActions";
import NotificationPanel from "./NotificationPanel";
import RecentStudents from "./RecentStudents";
import RecentPlacements from "./RecentPlacements";
import RecentCertificates from "./RecentCertificates";
import ActivityTimeline from "./ActivityTimeline";
import SystemHealth from "./SystemHealth";

function Dashboard() {
  return (
    <div className="dashboard-container">
      <DashboardHeader />
      <LiveClock />
      <StatisticsCards />
      <AnalyticsChart />
      <KPISection />
      <ExecutiveSummary />
      <QuickActions />
      <NotificationPanel />
      <RecentStudents />
      <RecentPlacements />
      <RecentCertificates />
      <ActivityTimeline />
      <SystemHealth />
    </div>
  );
}

export default Dashboard;