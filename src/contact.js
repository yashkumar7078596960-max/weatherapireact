import react, { useState } from "react";

const Contact = () => {
    const [a, setA] = useState(0)

    const inc = () => {
        setA(a + 1)
    }

    const dec = () => {
        if (a>0) {
            setA(a - 1)
        }
    }

    return (
        <>
            <button onClick={inc}> + </button>
            <input style={{ width: "50px", }} value={a} />
            <button onClick={dec}> - </button>
        </>
    )
};

export default Contact;
