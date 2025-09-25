import { useState } from "react"

function Progresso(){

  const [progresso, setProgresso] = useState(0)

  const aumentar = () => {
    setProgresso(progresso < 100 ? progresso + 10 : 100)
  }
    
  const diminuir = () => {
    setProgresso(progresso > 10 ? progresso - 10 : 0)
  }
  return(
    <>
    <h2>Progresso: <br /> {progresso}%</h2>
    <div className="barra-container">
        <div className="barra" style={{ width: `${progresso}%` }}></div>
      </div>
    <button onClick={diminuir}>-10%</button>
    <button onClick={aumentar}>+10%</button>
    </>
  )
}

export default Progresso;