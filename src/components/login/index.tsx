import { useState } from 'react';
import './login.css';

type LoginProps = {
  onLogin: () => void;
};

function Login({ onLogin }: LoginProps) {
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
		 			<label htmlFor="username">Username:</label>
		 			<input
						id="username" 
			 			type="text"
			 			value={userName} 
			 			onChange={(e)=>setUserName(e.target.value)}/> 
			 	</div>
		 		<div className="passwordContainer">
		 			<label htmlFor="password">Password:</label>
		 			<input
						id="password" 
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
