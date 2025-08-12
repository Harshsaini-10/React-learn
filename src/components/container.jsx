import Styles from "./container.module.css";

const Container = ({children}) => {

  return <div className={Styles.Container}>{children}</div>
}

export default Container;