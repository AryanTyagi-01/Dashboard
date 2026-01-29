import { Link } from "react-router-dom";
import { FaTachometerAlt ,  FaUser,  FaChartBar, FaCog, FaQuestionCircle } from "react-icons/fa";



function Sidebar() {
  return (
    <div className="box">
        <h1 className="title">My Dashboard </h1>
        <nav>
          <ul>
            <li className="li"><Link to="/Dashboard"><FaTachometerAlt />Dashboard</Link></li>
            <li className="li"><Link to="/profile">< FaUser/>Profile</Link></li>
            <li className="li"><Link to="/report"><  FaChartBar/>Reports</Link></li>
            <li className="li"><Link to="/setting"><FaCog/>Setting</Link></li>
            <li className="li"><Link to="/help"><FaQuestionCircle/>Help</Link></li>
          </ul>
        </nav>
      </div>
  );
}

export default Sidebar;
