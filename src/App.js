import './App.css';
import Navbar from './components/Navbar/Navbar';
import Home from './components/Home/Home';
import Services from './components/Services/Services'
import Project from './components/Project/Project';
import Contact from './components/Contact/Contact';
import Intro from './components/Intro/Intro';


function App() {
  return (
    <div>
      {/* <Intro /> */}
      <Navbar />
      <Home />
      <Services />
      <Project />
      <Contact />
    </div>

  );
}

export default App;
