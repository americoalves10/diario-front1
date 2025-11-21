import Cadastro from "./components/cadastro/cadastro";
import Login from "./components/login/login";



function App() {

 return (
   <div>
      <hr style={{ margin: '40px 0' }} />
      <h1>Diário Pessoal</h1>
      <Cadastro></Cadastro>
      <Login></Login>
   </div>
 );
  
}

export default App
