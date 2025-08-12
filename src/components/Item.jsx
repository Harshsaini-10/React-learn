import styles from "./Item.module.css";

let Items = ({ Fooditems }) => {

  const buyButton = (e) => {
    console.log(e);
    console.log(`${Fooditems} is buy`);
  }

  return (
    <li className={`${styles["list-items"]}  list-group-item`}>
      {Fooditems}
      <button className={`${styles["Button"]} btn btn-warning`}  
      onClick={(e) => buyButton(e)}>Buy</button>
    </li>
  );
};

export default Items;
