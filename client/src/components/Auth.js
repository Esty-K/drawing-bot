import { useState } from 'react';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { Panel } from 'primereact/panel';
import { register } from '../services/AuthService';
import { login } from '../services/AuthService'; 


export default function Auth({ setUser }) {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);


const handleLogin = async () => {
  try {
    const res = await login({ userName, password });

    if (res.status === 200) {
      const user = res.data;
      setUser(user);
      localStorage.setItem('userId', user.id);
      window.location.href = '/';
    } else {
      alert("Login failed");
    }
  } catch (err) {
  alert(err.response?.data || "Error connecting to server");
  }
};


  const handleRegister = async () => {


try {
  const res = await register({ userName, password });
  alert("You have registered successfully! Log in now.");
  setIsRegister(false);
} catch (err) {
  alert(err.response?.data || "Error connecting to server");
}
}

  return (
    <div style={{ display: 'flex', height: '100vh', justifyContent: 'center', alignItems: 'center', background: '#E0F7F1' }}>
      <Panel header={isRegister ? "Register" : "Login"} style={{ width: '320px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <InputText placeholder="Username" value={userName} onChange={e => setUserName(e.target.value)} />
          <InputText type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
          <Button label={isRegister ? "Register" : "Login"} className="p-button-success" onClick={isRegister ? handleRegister : handleLogin} />
          <Button label={isRegister ? "Already registered? Log in" : "Don't have an account? Register"} className="p-button-text" onClick={() => setIsRegister(!isRegister)} />
        </div>
      </Panel>
    </div>
  );
 } 

