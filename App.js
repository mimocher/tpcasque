import logo from './logo.svg';
import './App.css';
import Header from './composant/Header';
import Card from './composant/Card';
import Footer from './composant/Footer';

function App() {
  let siv = {
    display:"flex",
    justifyContent: "space-between"
  }
  return (
    <div className="App">
      <Header/>
      <div style={siv}>
        <Card/>
      <Card/>
      <Card/>
      </div>
      <Footer/>
    </div>
  );
}

export default App;