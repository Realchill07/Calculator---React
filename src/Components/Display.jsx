import css from "./Display.module.css";

function Display({valueToDisplay}) {
  return (<>
  <input id = {css.display} type = "text" value = {valueToDisplay} readOnly/>
    </>)
}

export default Display;