import React from "react"
import {createBrowserRouter} from "react-router-dom"


const Navbar = () => {
    const router = createBrowserRouter([
        {},
        {}
    ])
    return(
        <div>
            <nav>
                <a href="/"><li>Login</li></a>
                <a href="/"><li>Dashboard</li></a>
            </nav>
        </div>
    )
}

export default Navbar;