
import './App.css'
import Navbar from './Navbar'
import Body from './Body'
import Lower from './Lower'
import { MdColorLens } from 'react-icons/md'
import { RiGhost2Fill } from 'react-icons/ri'
function App() {
const logstyle={
  position:"relative",
  top:"3px",
  
}
const lefs={
  color:"#C9F56F",
  position:"relative",
 marginLeft:"-25px",
 top:"5px",
 fontSize:"25px",
 right:"10px"

}
  return(
    
    <div>
      <Navbar logstyle={logstyle} />
      <Body lefs={lefs}/>
      <Lower/>
    </div>
    
  )


}

export default App
