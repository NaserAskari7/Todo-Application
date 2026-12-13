import React, { useState, createContext } from 'react'

const AuthContext = createContext()

const Authprovider = ({ children }) => {
    const [islogged, setisloggedin] = useState(
        !!localStorage.getItem('accessToken')
    )

    return (
        <AuthContext.Provider
            value={{ islogged, setisloggedin }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export default Authprovider
export { AuthContext }