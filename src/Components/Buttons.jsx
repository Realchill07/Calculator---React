import css from "./Buttons.module.css";


function Buttons({handleOnKeyPress}) {

  const ButtonValues = ['1','2','C','3','4','+','5','6','-','7','8','*','9','0','/','=','.','Undo',]
  return (
  <><div id = {css.buttonsContainer}>
    
  {ButtonValues.map(ButtonValues => <button className = {css.buttons} onClick = {handleOnKeyPress}>{ButtonValues}</button>)}
  </div>
  </>
  )
}

export default Buttons;