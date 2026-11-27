import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './home';
import Contact from './contact';
import About from './about';
import Nav from './nav';
import Practice from './practice';
import Ld from './lightanddarkmode';
import Make from './make';
import Weather from './weather';




function App() {
  return (

    <>
      <BrowserRouter>

        {/* <Nav /> */}

        <Routes>

          <Route path='/' element={<Weather />} />
          {/* <Route path='/contact' element={<Contact />} />
          <Route path='/about' element={<About />} />
          <Route path='/practice' element={<Practice />} />
          <Route path='/theme' element={<Ld />} />
          <Route path='/bulb' element={<Make />} />
          <Route path='/weather' element={<Weather />} /> */}

    </Routes>

      </BrowserRouter>


    </>
  );
}

export default App;
