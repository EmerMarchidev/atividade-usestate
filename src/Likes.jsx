import { useState } from "react"

function Likes(){

  const [like, setLike] = useState(0)
  const [deslike, setDeslike] = useState(0)

  function darLike(){
    setLike(like + 1)
  }

  function darDeslike(){
    setDeslike(deslike + 1)
  }

  return(
    <>
    <h2>Like e Deslike</h2>
    <button onClick={darLike}>Like {like}</button>
    <button onClick={darDeslike}>Deslike {deslike}</button>
    </>
  )
}

export default Likes;