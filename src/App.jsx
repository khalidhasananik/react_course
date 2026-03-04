import './App.css'
import { useState } from 'react'

// this is props passing in react
// function Greet(props) {
//   return (
//     <h1>hello {props.name}</h1>
//   )
// }

// this is destructuring props in react 
function Greetings({ name }) {
  return (
    <h1>hello, {name}</h1>
  )
}

function App() {
  let name = "John";
  // let showGreeting = false;
  const [showGreeting, setShowGreeting] = useState(false);

  function toggleGreeting() {
    // if (showGreeting) {
    //   showGreeting = false;
    // } else {
    //   showGreeting = true;
    // }
    // showGreeting = !showGreeting;
    setShowGreeting(!showGreeting);
  }


  return (
    <div>
      <button onClick={toggleGreeting}> {showGreeting ? "Hide" : "Show"} Greeting</button>
      {showGreeting && <Greetings name={name} />}

    </div>
  )
}

export default App
