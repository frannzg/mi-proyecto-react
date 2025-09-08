import logo from './logo.svg';
import './App.css';
import ButtonText from './Button';
import ButtonForm from './ButtonForm';
import ShowPicture from './ShowPicture';


function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <ButtonText />
        <br></br>
        <ButtonForm />
        <ShowPicture />
        
      </header>
    </div>
  );
}

export default App;
