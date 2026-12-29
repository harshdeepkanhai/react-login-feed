import { useState } from 'react';
import './login.css';

function Login({ onLogin }) {
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');

 
   function handleLogin() {
    if (userName.length === 0 || password.length === 0) {
      alert('Enter valid values');
    } else {
      onLogin();
    }
  }

 		return(
 			<div className="loginContainer">
 			<div className="formContainer">
	 			<div className="usernameContainer">
		 			<span>Username:</span>
		 			<input 
			 			type="text"
			 			value={userName} 
			 			onChange={(e)=>setUserName(e.target.value)}/> 
			 	</div>
		 		<div className="passwordContainer">
		 			<span>Password:</span>
		 			<input 
			 			type="password"
			 			value={password} 
			 			onChange={(e)=>setPassword(e.target.value)}/> 
			 	</div>
			 	<div className="loginButtonContainer">
			 		<button onClick={() => handleLogin()} className="button">Login</button>
			 	</div>										
 			</div>
 			</div>
		)
}

export default Login;
