import logo from './logo.svg';
import './App.css';
import FirstComponent from './propsContainer/FirstComponent';
import SecondComponent from './propsContainer/SecondComponent';
import ThirdComponent from './propsContainer/ThirdComponent';
import FourthComponent from './propsContainer/FourthComponent';
import FifthComponent from './propsContainer/FifthComponent';


const user={
  name : "Chandu",
  Age : 26,
  City : "Hyderabad",
  Area : "Miyapur"
}

const myCar = {
  name : "Kia",
  model : "Seltos-16",
  year : 2016,
  color : "black",
  engine : "revenault"
}

function App() {
  return (
    <div className="App">
      {/* <FirstComponent name="Chandu"/> */}
      <FirstComponent name={user.name}/>
      <FirstComponent name={user.City}/>
      <SecondComponent name={user.Age}/>
      <ThirdComponent name="Satish"/>
      <FourthComponent myCar = {myCar}/>
      <FifthComponent name="Sunil"/>
    </div>
  );
}

export default App;
