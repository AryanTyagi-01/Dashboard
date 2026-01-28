import { Link } from "react-router-dom";
// import Login from "./Login";

function Sidebar() {
  return (
    <div className="box">
        <h1 className="title">My Dashboard </h1>
        <nav>
          <ul>
            <li className="li"><Link to="/Dashboard">Dashboard</Link></li>
            <li className="li"><Link to="/profile">Profile</Link></li>
            <li className="li"><Link to="/report">Reports</Link></li>
            <li className="li"><Link to="/setting">Settings</Link></li>
            <li className="li"><Link to="/help">Help</Link></li>
          </ul>
        </nav>
      </div>
  );
}

export default Sidebar;
