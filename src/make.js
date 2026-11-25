
import React, { useState } from "react";

const Make = () => {

    const [light, setLight] = useState(false);

    const toggle = () => {
        setLight(!light);
    };

    return (
        <>
            <h1>Bulb ON / OFF</h1>

            <h1>{light ? " Bulb ON" : " Bulb OFF"}</h1>

            <button onClick={toggle}>
                {light ? "OFF" : "ON"}
            </button>
        </>
    );
};

export default Make;
