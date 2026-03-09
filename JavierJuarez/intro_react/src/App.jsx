import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Boton from "./components/Boton";
function App() {
  const [count, setCount] = useState(0)

  return <>
    <h1>Hola esta es mi primer pagina con react</h1>
    <p>vamos a crear el primer componente</p>
      
    <Boton texto="Haz click aqui" onClick={() => alert ("Hola mundo")}/>
 
 <Boton texto="Haz click aqui"
 onClick={() => alert ("Hola, Promo26")}/>


</>
}

export default App;