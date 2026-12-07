import Regrequest from "../function-01/pages/AdminDashboard/registerrequest";
import AdminDah from "../function-01/pages/AdminDashboard/AdminDashboard";
import PlayerRequest from "../function-01/pages/AdminDashboard/PlayerRequests";
import Tform from "../function-01/component/AdminDashboard/tournamentform";
import TournamentPage from "../function-01/pages/AdminDashboard/tournament";
import Udash from "../function-01/pages/userDashboard/udash"
import Applyform from "../function-01/component/userDashboard/tApplyform";
import UserDash from "../function-01/pages/userDashboard/UserDashboard";
import Medical from "../function-01/pages/userDashboard/medical";
import Tab3 from "../function-01/pages/userDashboard/tab3";
import Tab4  from "../function-01/pages/userDashboard/tab4";
import Tab5 from "../function-01/pages/userDashboard/tab5";
import Faid from "../function-01/pages/AdminDashboard/firstaid";
import Setting from "../function-01/pages/AdminDashboard/setting";
import UserSetting from "../function-01/pages/userDashboard/useSetting";
import Trequests from "../function-01/pages/AdminDashboard/Trequests";


const function_01 = [
   
    {path: "/pages/Regrequest" ,  element: <Regrequest/>  },
    {path: "/pages/admindash" ,  element: <AdminDah/>  },
    {path : "/pages/playerRequest" , element : <PlayerRequest/>},
    {path : "/component/tounform" , element : <Tform/>},
    {path: "/pages/tournament" ,  element: <TournamentPage/>  },
    {path: "/pages/userDashbord/udash" ,  element: <Udash/>  },
    {path : "/pages/applyform"  , element : <Applyform/>},
    {path : "/pages/userDash"  , element : <UserDash/>},
    {path : "/pages/medical"  , element : <Medical/>},
    {path : "/pages/tab3"  , element : <Tab3/>},
    {path : "/pages/tab4"  , element : <Tab4/>},
    {path : "/pages/tab5"  , element : <Tab5/>},
    {path : "/pages/firstaid" , element : <Faid/>},
    {path : "/pages/AdminDashboard/setting" , element : <Setting/>},
    {path : "/pages/userdashboard/setting" , element : <UserSetting/>},
    {path:"/pages/AdminDashboard/Trequests" , element : <Trequests/>},



];


export default function_01;