import './assets/css/style.css'

import Header from './components/Header'
import Footer from './components/Footer'
import Main from './components/Main'
import Register from './components/Register'
import Login from './components/Login'
import Authprovider from './Authprovider'
import Dashboard from './components/Dashboard'
import TodoList from './components/TodoList'
import CreateTodo from './components/CreateTodo'
import UpdateTodo from './components/UpdateTodo'

import { BrowserRouter, Routes, Route } from "react-router-dom"

function App() {
  return (
    <>
      <Authprovider>
        <BrowserRouter>
        <Header />

        <Routes>
          <Route path='/' element={<Main />} />
          <Route path='/register' element={<Register />} />
          <Route path='/login'  element={<Login/>}/>
          <Route path='/dashboard' element={<Dashboard/>}/>
          <Route path="/todos" element={<TodoList />} />
          <Route path="/create-todo" element={<CreateTodo />} />
          <Route path="/update-todo/:id" element={<UpdateTodo />} />
          </Routes>
        <Footer />
       </BrowserRouter>
      </Authprovider>
    </>
  )
}

export default App