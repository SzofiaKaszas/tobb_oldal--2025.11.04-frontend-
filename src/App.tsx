import "bootstrap";
import "./App.css";
import { Outlet } from "react-router";
import { Nav } from "./Nav";

function App() {
  return (
    <div>
      <Nav/>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default App;
