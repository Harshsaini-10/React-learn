import Items from "./Item";

const FoodItems = ({ FoodItems }) => {
  return (
    <ul className="list-group">
      {FoodItems.map((item) => (
        <Items key={item} Fooditems={item}></Items>
      ))}
    </ul>
  );
};

export default FoodItems;
