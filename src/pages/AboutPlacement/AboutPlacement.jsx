import "./AboutPlacement.css";
import Mission from "./Mission";
import Vision from "./Vision";
import Objectives from "./Objectives";
import PlacementProcess from "./PlacementProcess";
import Statistics from "./Statistics";
import TeamMembers from "./TeamMembers";

const AboutPlacement = () => {
  return (
    <div className="about-placement-container">
      <h2 className="page-title">About Placement Cell</h2>

      <Mission />
      <Vision />
      <Objectives />
      <PlacementProcess />
      <Statistics />
      <TeamMembers />
    </div>
  );
};

export default AboutPlacement;