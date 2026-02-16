import AppRoutes from "./AppRoutes";
import { Link } from "react-router-dom";

function App() {
 return (
    <>
     

      <nav>
       <Link to="/">Home</Link> | <Link to="/about">About</Link> |
      <Link to="/todos">Todos</Link>

        
      </nav>

      <AppRoutes/>
    </>
  );
}

export default App;