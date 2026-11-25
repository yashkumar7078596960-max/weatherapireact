import React, {useState} from "react";
const Practice = () => {

    const [clr, setClr] = useState()

    const black = () => {
        setClr('black')
    }

    const red = () => {
        setClr('red')
    }

    const blue = () => {
        setClr('Blue')
    }

    return (


        <>
            <br /><br /><br /><br />
            <button onClick={black}>black</button>
            <button onClick={red}>red</button>
            <button onClick={blue}>blue</button>

            <h1 style={{ color: clr }}>This is {clr} Color</h1>

        </>

)


};
export default Practice;
