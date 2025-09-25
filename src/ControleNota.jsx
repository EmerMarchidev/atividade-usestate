import { useState } from "react";

function ControleNota(){
  
  const [nome, setNome] = useState("")
  const [nota, setNota] = useState("")

   const resultado = nota !== "" 
    ? (Number(nota) >= 7 ? "Aprovado" : "Reprovado") : ""

  return(
    <>
    <h2>Controle de Nota</h2>
    <input type="text" placeholder="nome" value={nome} onChange={(e) => setNome(e.target.value)}/>
    <input type="number" placeholder="nota" value={nota} onChange={(e) => setNota(e.target.value)}/>

    {nome && nota !== "" && (
      <p>{nome} está {resultado}</p>
    )}
    </>
  )
}

export default ControleNota;