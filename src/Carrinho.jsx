import { useState } from "react";

function Carrinho(){

  const [quantidade, setQuantidade] = useState(1)
  const [valor, setValor] = useState(50)

  function aumentarQuant(){
      setQuantidade(quantidade + 1)
  }

  function diminuirQuant(){
    setQuantidade(quantidade > 1 ? quantidade - 1 : 1)
  }

  const valorTotal = quantidade * valor

  return(
    <>
      <button onClick={diminuirQuant}>-</button>
      <button onClick={aumentarQuant}>+</button>
      <h2>Carrinho {quantidade}</h2>
      <p>{valorTotal.toFixed(2)}</p>
    </>
  )
}

export default Carrinho;