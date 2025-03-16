import logo from './logo.svg';
import './App.css';
import Navbar from './Navbar';
import Home from './Home';
import Education from './Education';
import Projects from './Project';
import About from './About';
import Contact from './Contact';
import { Route,router,Routes } from 'react-router-dom';

function App() {
  return (
    <div>
    {/* <Navbar />
    <Home />
    <Education />
    <Projects />
    < About />
    <Contact /> */}
<Navbar />

<Routes>
              {/* <Route path='/' element={<Navbar/>}></Route> */}
              <Route path='/'element={<Home/>}></Route>
              <Route path='/Home'element={<Home/>}></Route>
              <Route path='/Education'element={<Education/>}></Route>
              <Route path='/Projects'element={<Projects/>}></Route>
              <Route path='/Contact'element={<Contact/>}></Route>
              <Route path='/About'element={<About/>}> </Route>
      
          </Routes>
    </div>
   
  );
}

export default App;
