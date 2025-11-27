import Label from './Label.jsx';
import Labelln from './Labelln.jsx';
import Button from './Button.jsx';
import InputText from './InputText.jsx';
import InputPassword from './InputPassword.jsx';
import '../styles/Login.css';

function Login() {
  return (
    <>
      <div className="login-container">
        <Labelln text="Login" />
        <InputText placeholder="Usuário" />
        <InputPassword placeholder="Senha" />
        <Button value="Login" />
      </div>
    </>
  );
}

export default Login;
