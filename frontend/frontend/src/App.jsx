import { useState } from "react";

function App(){
  const [num1,setNum1]=useState("");
  const [num2,setNum2]=useState("");
  const [operation, setOperation]=useState("add");
  const [result, setResult]=useState(null);

  const calculate= async () => {
    const res=await fetch("http://localhost:3001/calculate",{
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({
        num1: parseFloat(num1),
        num2: parseFloat(num2),
        operation,
      }),
    });
    const data= await res.json();
    setResult(data.result);
  };
  return (
    <div style={{padding:20}}>
      <h1>Calculadora</h1>
      <input type="number"
      placeholder="Número 1" 
      value={num1}
      onChange={(e)=>setNum1(e.target.value)}
      />
      <input type="number"
      placeholder="Número 2" 
      value={num2}
      onChange={(e)=>setNum2(e.target.value)}
      />
      <select value={operation} onChange={(e)=>setOperation(e.target.value)}>
        <option value="add">Sumar</option>
        <option value="subtract">Restar</option>
        <option value="multiply">Multiplicar</option>
        <option value="divide">Dividir</option>
      </select>
      <button onClick={calculate}>Calcular</button>
      {result !==null && <h2>Resultado: {result}</h2>}

    </div>
  );

}

export default App;