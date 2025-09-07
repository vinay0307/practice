import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Data from './Data'
import Form from './Form'
import UseEffect from './UseEffect'
import Fetch from './Fetch'
import MultipleReturn from './MultipleReturn'
//import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
 {/* <Data/> */}
 {/* <Form/> */}
 {/* <UseEffect/> */}
 {/* <Fetch/> */}
 <MultipleReturn/>
  </StrictMode>,
)
