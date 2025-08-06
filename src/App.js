import './App.css';
import Header from './components/Header';
import About from './components/About';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  const skillsList = ["React", "JavaScript", "CSS", "HTML"];

  return (
    <div className="App">
      <Header name="Simrah Tariq" />
      <About bio="I am a front end developer." />
      <Skills skills={skillsList} />
      <Contact />
    </div>
  );
}

export default App;

