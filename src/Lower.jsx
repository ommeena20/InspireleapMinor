import Investor from "./assets/Investor.jpg";
import { MdOutlineStarPurple500 } from "react-icons/md";

import G1 from "./assets/G1.jpeg";
import G2 from "./assets/G2.jpeg";

import { FaApple } from "react-icons/fa";

function Lower(){
    return(
        <div className="lowerpart">
            <div className="leftcorner">
          
              <img className="videogirl" src={Investor} alt="" />
            </div>
            <div className="middlecard">
                <p>Discover and join  <br />New Meti app! </p>
                <button>Get for ios<FaApple /></button>
               
            </div>
            <div className="rightcorner">
                    <div className="twologo">
                     <img className="G1I" src={G1} alt="" />
                      <img className="G2I" src={G2} alt="" />
                      <h1 style={{fontSize:"20px"}} className="star" >5<MdOutlineStarPurple500 style={{fontSize:"12px"}}  /></h1>
                    </div>
                <h4> Dive into Seamless <br /> Communication <br /> Anytime, Anywhere</h4> 
            </div>
        </div>
    )
}
export default Lower;