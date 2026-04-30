import { useState } from 'react'
import './App.css'
import CapturadorTexto from './components/capturadorTexto';
import ListaTareas from './components/ListaTareas';
import BotonMensajeInvisible from './components/BotonMensajeInvisible';

function App() {

  return (
    <>
      <h1>My React App</h1>
      <CapturadorTexto />
      <ListaTareas />
      <BotonMensajeInvisible />
    </>
  )
}

export default App
