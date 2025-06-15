import { useState } from "react";
import "./App.css";
import FAQ from "./Components/FAQ";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <FAQ />
    </>
  );
}

export default App;
