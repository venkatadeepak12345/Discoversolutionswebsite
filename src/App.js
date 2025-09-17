import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; // Optional for JS components
import Meals from './Meals';
import { Route, Routes } from 'react-router-dom';
import Routing from './Components/HIT/Routing';
import Header from './Components/HIT/Header';




function App() {
  return (
    <div className="App">
      <Header/>
 <Routing/>
    </div>
  );
}
export default App;
