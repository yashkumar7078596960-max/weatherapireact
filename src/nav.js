import react from "react";
import { Link } from "react-router-dom";
const Nav = () => {
    const data = [
        {
            "item": "Home",
            "url": "/"
        },
        {
            "item": "About",
            "url": "/about"
        },

        {
            "item": "Contact",
            "url": "/contact"
        },

        {
            "item": "Practice",
            "url": "/practice"
        },
        {
            "item": "Theme",
            "url": "/theme"
        },

        {
            "item": "Bulb",
            "url": "/bulb"
        },
        {
            "item": "Weather",
            "url": "/weather"
        },



    ]
    return (
        <>

            {
                data.map((a) => {
                    return (
                        <>
                            <Link to={a.url}>{a.item}</Link>
                        </>
                    )
                })
        }

        </>
    )
};
export default Nav;
