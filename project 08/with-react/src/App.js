import logo from './logo.svg';
import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';

function App() {
  const[value,setvalue] = useState(0);
  return (
    <div className="App">
      <Navbar logoText="Rudra"/>
      <div className="value">{value}</div>
      <button onClick={()=>{setvalue(value +1)}}>click me</button>
    </div>
  );
}

export default App;
