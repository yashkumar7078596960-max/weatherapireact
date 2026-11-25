 import react, { useState } from "react";
 const About = () => {

   const [clr, setClr] = useState()

 const red = () => {
      setClr('red')
    }

    const green = () => {
         setClr('green')
     }

   const blue = () => {
                 setClr('blue')
    }
    return (
        <>
            <br /><br /><br /><br />
             <button onClick={red}>Red</button>
            <button onClick={green}>Green</button>
             <button onClick={blue}>Blue</button>

             <h1 style={{color:clr}}>This is {clr} Color</h1>
         </>
     )
 };
 export default About;

