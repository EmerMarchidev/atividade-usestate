import { useState } from "react";

function ConversorTemperatura(){

  const [celsius, setCelsius] = useState();

  const fahrenheit = celsius !== "" && (celsius)
    ? ((celsius) * 9 / 5) + 32
    : "";

  return(
    <>
      <h2>Conversor de Temperatura</h2>
      <input type="number" placeholder="Digite em Celsius" value={celsius} onChange={(e) => setCelsius(e.target.value)} />
      <p>Fahrenheit: {fahrenheit}</p>
    </>
  )
}

export default ConversorTemperatura;