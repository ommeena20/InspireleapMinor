import { RiPlayCircleLine } from "react-icons/ri";
import  circle  from "./assets/circle.jpeg";
import Resboy from "./assets/Resboy.jpg";
import co from "./assets/co.png";



function Body({lefs}){
    return(
   <div className="content">
    <div className="leftpart">
        <h1>Connect</h1>
        <p>
          <RiPlayCircleLine style={lefs}  /> AI- powered meetings <br/>for smaller <br/>collaboration <br/>easy to use anywhere
        </p>
    </div>
    <div className="right">
        <button>Sales AI Assistant</button>
        <img className="mainimage" src={Resboy} alt="" />
        <img className="person" src={co} alt="" />
    </div>
    <div className="end">
        <h1>with <img style={{height:"50px",width:"60px",borderRadius:"100px",marginLeft:"-10px",marginRight:"-10px",marginTop:"-10px",boxShadow:"2px 2px 4px red",backgroundColor:"green"}} src={circle} alt="" /> AI
        </h1>
    </div>
   </div>
    )
}

export default Body;
    