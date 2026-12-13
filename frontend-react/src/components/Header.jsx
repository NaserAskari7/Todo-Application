import React, { useContext } from 'react'
import Button from './Button'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AuthContext } from '../Authprovider'

const Header = () => {
    const { islogged, setisloggedin } = useContext(AuthContext)
    const { pathname } = useLocation()
    const navigate = useNavigate()

    const handleLogout = () => {
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')

        setisloggedin(false)

        navigate('/login')
    }

    return (
        <nav className='navbar container pt-3 pb-3 align-items-start'>
            <Link className='navbar-brand text-light' to='/'>
                <h1>Todo Desk</h1>
            </Link>

            <div>
                {islogged && pathname === '/dashboard' ? (
                    <button
                        className='btn btn-danger'
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                ) : pathname === '/' || !islogged ? (
                    <>
                        <Button
                            text='Login'
                            class='btn-outline-info'
                            url='/login'
                        />
                        &nbsp;
                        <Button
                            text='Register'
                            class='btn-info'
                            url='/register'
                        />
                    </>
                ) : null}
            </div>
        </nav>
    )
}

export default Header