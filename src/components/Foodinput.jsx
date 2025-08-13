import Styles from "./Foodinput.module.css";

function Foodinput() {

  const HendleOnChange = (e) => {
    console.log(e.target.value)
  }

  return (
    <input className={Styles.FD} type="text" placeholder="Enter product Name" 
    onChange={HendleOnChange}/>
  );
}

export default Foodinput;
