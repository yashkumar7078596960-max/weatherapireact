
import React, { useState } from "react";

const Ld = () => {

    const [clr, setClr] = useState(true)

    const dark = () => {
        setClr(!clr)
    }

    return (
        <>
            <div style={{
                backgroundColor: clr ? "white" : "black",
                color: clr ? "black" : "white",
                padding: "30px"
            }}>

                <h1>This is light and dark mode</h1>

                <button onClick={dark}>
                    {clr ? "Dark" : "Light"}
                </button>

            </div>
        </>
    )
}

export default Ld
