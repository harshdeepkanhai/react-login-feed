import {useState } from 'react';
import './App.css';

import Login from './components/login';
import Feed from './components/feed/';


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);


    return (
      <div className="App">
        { isLoggedIn ? <Feed /> : <Login onLogin={() => setIsLoggedIn(true)} />}
      </div>
    );

}

export default App;