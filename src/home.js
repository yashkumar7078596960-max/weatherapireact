import react, { useState } from "react";
const Home = () => {
  const [a, setA] = useState(0)

  const inc = () => {
    setA(a+1)
  }
  const dec = () => {
    if (a > 0) {

      setA(a-1)
    }
  }
  return (
    <>

      <br />
      <br />
      <br />

      <button onClick={dec}> - </button>
      <input style={{width:"30px"}} value={a}/>
      <button onClick={inc}> + </button>

    </>
  )





};
export default Home;
