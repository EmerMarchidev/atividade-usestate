import { useState } from "react";

function Votacao(){

  const [opcaoA,setOpcaoA] = useState(0)
  const [opcaoB,setOpcaoB] = useState(0)
  const [opcaoC,setOpcaoC] = useState(0)

  function votarA(){
    setOpcaoA(opcaoA + 1)
  }

   function votarB(){
    setOpcaoB(opcaoB + 1)
  }

   function votarC(){
    setOpcaoC(opcaoC + 1)
  }

  return (
    <>
    <h2>Votar:</h2>
    <button onClick={votarA}>A</button>
    <button onClick={votarB}>B</button>
    <button onClick={votarC}>C</button>
    <h2>Placar:</h2>
    <p>A = {opcaoA}<br /> B = {opcaoB}<br /> C = {opcaoC}</p>
    </>
  )
}

export default Votacao;