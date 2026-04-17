
import { BrowserRouter, Routes,Route } from "react-router-dom";
import "./App.css";
import 'bootstrap/dist/css/bootstrap.css'
import Registration from "./components/Registration";
import View from "./components/View";
import Nav from "./components/Nav";
import Update from "./components/Update";

function App() {


  return <>
  <BrowserRouter>
  <Nav/>
  <Routes>
    <Route path="/" element={<Registration/>} />
    <Route path="/view" element={<View/>} />
    <Route path="/update" element = {<Update/>}/>
  </Routes>
  </BrowserRouter>
  </>;
}

export default App;
