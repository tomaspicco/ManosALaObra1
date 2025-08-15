import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./index.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>LISTA DE TAREAS DE TOMÁS</h1>
      <div className="agregar-tarea">
        <input type="text" placeholder="Agregar una nueva tarea..." />
        <button>Agregar</button>
      </div>
      <ul>
        <li>
          <input type="checkbox" />
          Tarea 1<button>🗑️</button>
        </li>
        <li>
          <input type="checkbox" />
          Tarea 2<button>🗑️</button>
        </li>
        <li>
          <input type="checkbox" />
          Tarea 3<button>🗑️</button>
        </li>
        <li>
          <input type="checkbox" />
          Tarea 4<button>🗑️</button>
        </li>
        <li>
          <input type="checkbox" />
          Tarea 5<button>🗑️</button>
        </li>
        <li>
          <input type="checkbox" />
          Tarea 6<button>🗑️</button>
        </li>
      </ul>
    </>
  );
}

export default App;
