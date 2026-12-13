import React, { useState } from 'react'
import axios from 'axios'

const Register = () => {
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [errors, setErrors] = useState({})
    const [success, setSuccess] = useState(false)

    const handleRegistration = async (e) => {
        e.preventDefault()

        setErrors({})
        setSuccess(false)

        const userdata = {
            username,
            email,
            password
        }

        try {
            const response = await axios.post(
                'http://127.0.0.1:8000/api/v1/register/',
                userdata
            )

            console.log('response data', response.data)

            setSuccess(true)
            setUsername('')
            setEmail('')
            setPassword('')
        }
        catch (error) {
            setSuccess(false)

            if (error.response) {
                setErrors(error.response.data)
            }

            console.error('registration error', error.response?.data)
        }
    }

    return (
        <>
            <div className='container'>
                <div className='row justify-content-center'>
                    <div className='col-md-6 bg-dark p-4 rounded'>

                        <h3 className='text-light text-center p-3'>
                            Create An Account
                        </h3>

                        <form onSubmit={handleRegistration}>

                            <div className='mb-3'>
                                <input
                                    type="text"
                                    className='form-control'
                                    placeholder='Enter Username'
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                />

                                <small>
                                    {errors.username && (
                                        <div className='text-danger'>
                                            {errors.username[0]}
                                        </div>
                                    )}
                                </small>
                            </div>

                            <div className='mb-3'>
                                <input
                                    type="email"
                                    className='form-control'
                                    placeholder='Enter Email'
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />

                                <small>
                                    {errors.email && (
                                        <div className='text-danger'>
                                            {errors.email[0]}
                                        </div>
                                    )}
                                </small>
                            </div>

                            <div className='mb-3'>
                                <input
                                    type="password"
                                    className='form-control'
                                    placeholder='Set Password'
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />

                                <small>
                                    {errors.password && (
                                        <div className='text-danger'>
                                            {errors.password[0]}
                                        </div>
                                    )}
                                </small>
                            </div>

                            {success && (
                                <div className='alert alert-success'>
                                    Registration Successful
                                </div>
                            )}

                            <button
                                type='submit'
                                className='btn btn-info d-block mx-auto'
                            >
                                Register
                            </button>

                        </form>

                    </div>
                </div>
            </div>
        </>
    )
}

export default Register