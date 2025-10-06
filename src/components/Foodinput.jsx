import Styles from "./Foodinput.module.css";

function Foodinput({ HendleOnChange }) {
  return (
    <input
      className={Styles.FD}
      type="text"
      placeholder="Enter product Name"
      onChange={HendleOnChange}
    />
  );
}

export default Foodinput;
