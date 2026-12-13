import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'

const TodoList = ({ showDashboard = false }) => {
  const [todos, setTodos] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    const fetchTodos = async () => {
      try {
        const { data } = await api.get('todos/')
        if (active) {
          setTodos(data)
          setError('')
        }
      } catch (requestError) {
        if (active) {
          setError(requestError.response?.data?.detail || 'Unable to load tasks. Please sign in again.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    fetchTodos()
    return () => {
      active = false
    }
  }, [])

  const deleteTodo = async (id) => {
    try {
      await api.delete(`todos/${id}/`)
      setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id))
      setError('')
    } catch (requestError) {
      setError(requestError.response?.data?.detail || 'Unable to delete this task.')
    }
  }

  const setTodoStatus = async (todo) => {
    try {
      const { data } = await api.patch(`todos/${todo.id}/`, {
        is_completed: !todo.is_completed,
      })
      setTodos((currentTodos) => currentTodos.map((item) => item.id === todo.id ? data : item))
      setError('')
    } catch (requestError) {
      setError(requestError.response?.data?.detail || 'Unable to update this task status.')
    }
  }

  const completedCount = todos.filter((todo) => todo.is_completed).length
  const pendingCount = todos.length - completedCount

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-light">{showDashboard ? 'My Tasks' : 'Todo List'}</h2>
        <Link to="/create-todo" className="btn btn-info">Add Task</Link>
      </div>

      {showDashboard && (
        <div className="card bg-dark text-light p-3 mb-4">
          <h4>Total Tasks: {todos.length}</h4>
          <p className="mb-0">Pending: {pendingCount} | Completed: {completedCount}</p>
        </div>
      )}

      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {loading ? (
        <p className="text-light">Loading tasks...</p>
      ) : (
        <table className="table table-dark mt-4">
          <thead>
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {todos.length === 0 ? (
              <tr><td colSpan="4">No tasks yet. Add one to get started.</td></tr>
            ) : todos.map((todo) => (
              <tr key={todo.id}>
                <td>{todo.title}</td>
                <td>{todo.desc || '-'}</td>
                <td>
                  <button
                    type="button"
                    className={`btn btn-sm ${todo.is_completed ? 'btn-success' : 'btn-secondary'}`}
                    onClick={() => setTodoStatus(todo)}
                    aria-label={`Mark ${todo.title} as ${todo.is_completed ? 'not completed' : 'completed'}`}
                  >
                    {todo.is_completed ? 'Completed' : 'Not completed'}
                  </button>
                </td>
                <td>
                  <Link to={`/update-todo/${todo.id}`} className="btn btn-warning btn-sm me-2">Edit</Link>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteTodo(todo.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

    </div>
  )
}

export default TodoList