import { Route,Routes } from "react-router-dom";
import Dashboard from "./Dashboard";
import Profile from "./Profile";
import Report from "./Report";
import Setting from "./Setting";
import Help from "./Help";
import Pagenotfound from "./Pagenotfound";
import Footer from "./Footer";

function Mainbar(){
    return(
        <>
        <Routes>
            <Route path="/Dashboard" element={<Dashboard/>}/>
            <Route path="/profile" element={<Profile/>}/>
            <Route path="/report"  element={<Report/>}/>
            <Route path="/help"    element={<Help/>}/>
            <Route path="/setting"  element={<Setting/>}/>
            <Route path="*"        element={<Pagenotfound/>}/>
        </Routes>
        <Footer/>
        </>
    )
}
export default Mainbar;