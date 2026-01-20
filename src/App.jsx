import Display from "./Components/Display.jsx";
import Buttons from "./Components/Buttons.jsx";
import css from "./App.module.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from "react";

function App() {
  let [inputNo, setInputNo] = useState("");

  let handleInput = (event) => {
    let input = event.target.innerHTML;   
    if (event.target.innerHTML === `=`){
      let result = eval(inputNo);
      setInputNo(result);
    }
    else if (event.target.innerHTML === `C`){
      setInputNo("");
    }
    else if (event.target.innerHTML === `Undo`){
      setInputNo(inputNo.slice(0,-1));
    }
    else{
    let desiredInput = inputNo + input;
    setInputNo(desiredInput);
  }
}

return (<><div id = {css.MainContainer}>
<Display valueToDisplay = {inputNo}/>
<Buttons handleOnKeyPress = {handleInput}/>
</div>
</>)

}

export default App
