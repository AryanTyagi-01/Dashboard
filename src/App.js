import { BrowserRouter as Router } from "react-router-dom";
import Sidebar from "./component/Sidebar";
import Mainbar from "./component/Mainbar";
// import Login from "./component/Login";
import Footer from "./component/Footer"
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app">
        <Sidebar />
        <Mainbar />
        {/* <Footer /> */}
      </div>
    </Router >
  );
}

export default App;
