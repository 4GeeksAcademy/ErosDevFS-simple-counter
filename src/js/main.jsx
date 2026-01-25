import React from 'react'
import ReactDOM from 'react-dom/client'

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"
import 'bootstrap-icons/font/bootstrap-icons.css';

// index.css'
import '../styles/index.css'
import SecondsCounter from './components/SecondsCounter';

// components


const myRoot = ReactDOM.createRoot(document.getElementById('root'))

 


const intervalID = setInterval(myCallback, 1000)
let seconds = 0




function myCallback(){


  let unidad = seconds % 10;
  let decena = Math.floor(seconds/10) % 10
  let centena = Math.floor(seconds / 100) % 10
  let unidadMil = Math.floor(seconds / 1000) % 10 
  let decenaMil = Math.floor(seconds / 10000) % 10 
  let centenaMil = Math.floor(seconds / 100000) % 10 
  
   myRoot.render(
  <React.StrictMode>
    <SecondsCounter centenasMil={centenaMil} decenasMil={decenaMil} unidadesMil={unidadMil} centenas={centena} unidades={unidad} decenas={decena} />
  </React.StrictMode>)
  seconds++
}
