import "bootstrap/dist/css/bootstrap.min.css";
import FoodItems from "./components/FoodItems";
import Head from "./components/Head";
import ErrorMess from "./components/ErrorMess";
import Container from "./components/container";
import Foodinput from "./components/Foodinput";

function App() {
  // let foodItems = [];
  let foodItems = ["dal", "Green vagetables", "Fruit", "Roti", "Salad"];

  // if(foodItems.length === 0){
  //   return <h1>I am still hangry</h1>
  // }

  const HendleOnChange = (e) => {
    console.log(e.target.value)
  }

  return (
    <>
    
    <Container>
      <Head></Head>

      <ErrorMess FoodItems={foodItems}></ErrorMess>

      <Foodinput HendleOnChange = {HendleOnChange}></Foodinput>

      {/* Tarnary opretor */}
      {/* {foodItems.length === 0 ? <h1>I am still hangry</h1> : null} */}

      <FoodItems FoodItems={foodItems}></FoodItems>
    </Container>



    </>
  );
}

export default App;
