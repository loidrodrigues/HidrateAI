import "./App.css";
import { HandleDetect } from "../src/components/handleDetect";
import { useState } from "react";
function App() {
  const [show, setShow] = useState(false);
  return (
    <div className="m-10">
      <button
        onClick={() => setShow(!show)}
        className="bg-amber-500 text-white px-4 py-2 rounded-lg mb-4 mt-10"
      >
        Mostrar / Ocultar
      </button>
      {show && <HandleDetect />}
    </div>
  );
}

export default App;
