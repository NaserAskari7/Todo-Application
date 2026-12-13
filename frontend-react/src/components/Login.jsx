import axios from 'axios'
import { useContext, useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../Authprovider'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()
  const [errors, setErrors] = useState({})
  const { setisloggedin } = useContext(AuthContext)
  

  const handlelogin = async (e) =>{
    e.preventDefault();
    const userdata ={
      username,password
    };
    try{
      const response = await axios.post('http://127.0.0.1:8000/api/v1/token/',userdata)
      localStorage.setItem('accessToken',response.data.access)
      localStorage.setItem('refreshToken',response.data.refresh)
      console.log('Login Successful');
      setisloggedin(true)
      navigate('/dashboard')
    } catch (error) {
      const message = error.response
        ? 'Invalid username or password.'
        : 'Unable to connect to the server. Please make sure the backend is running.'
      console.error('Login failed:', error.response?.data || error.message)
      setErrors({ message })
    }
    
  }
  return (
    <>
            <div className='container'>
                <div className='row justify-content-center'>
                    <div className='col-md-6 bg-dark p-4 rounded'>

                        <h3 className='text-light text-center p-3'>
                            Login To Your Account
                        </h3>

                        <form onSubmit={handlelogin}>

                            <div className='mb-3'>
                                <input
                                    type="text"
                                    className='form-control'
                                    placeholder='Enter Username'
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                />
                      
                            </div>

                            <div className='mb-3'>
                                <input
                                    type="password"
                                    className='form-control'
                                    placeholder='Enter Password'
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                            {errors.message && <div className='text-danger'>{errors.message}</div>}
                          
                            <button
                                type='submit'
                                className='btn btn-info d-block mx-auto'
                            >
                                Login
                            </button>

                        </form>

                    </div>
                </div>
            </div>
        </>
  )
}

export default Login