import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Forms from "./pages/forms.jsx"
import { Welcome,Vit } from './component/harsha.jsx'
import Fetch from "./component/useeffect.jsx"
import { BrowserRouter, Routes, Router, Link} from "react-router-dom";
function App() {
  return (
    <>
    <Fetch />
    <Prop/>
    </>

    
  );
}

export default App;


