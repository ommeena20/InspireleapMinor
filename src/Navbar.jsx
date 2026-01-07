
import { MdDownloadForOffline } from "react-icons/md";
import { CgShapeTriangle } from "react-icons/cg";



function Navbar({logstyle}){
   return(
    <div className="Header">

        <div  className="logo2" >
           <h1> <CgShapeTriangle style={{color:"#cdff69",marginTop:"10px","position":"relative",top:"4px"}} />meti</h1>
        </div>

        <div className="items">
            <a className="firsta"  href="">Features</a>
            <a href="">Pricing</a>
            <a href="">Support</a>
            <a href="">Contact</a>
        </div>

        <div className="buttonsupport">
            <button>Download App <MdDownloadForOffline style={logstyle}  /></button>
        </div>

    </div>
   )
}




export default Navbar;