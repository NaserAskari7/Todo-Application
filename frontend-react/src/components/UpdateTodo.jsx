import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../api'

const UpdateTodo = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [isCompleted, setIsCompleted] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadTodo = async () => {
      try {
        const { data } = await api.get(`todos/${id}/`)
        setTitle(data.title)
        setDescription(data.desc || '')
        setIsCompleted(data.is_completed)
      } catch (requestError) {
        setError(requestError.response?.data?.detail || 'Unable to load this task.')
      } finally {
        setLoading(false)
      }
    }

    loadTodo()
  }, [id])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    try {
      await api.put(`todos/${id}/`, {
        title,
        desc: description,
        is_completed: isCompleted,
      })
      navigate('/dashboard')
    } catch (requestError) {
      setError(requestError.response?.data?.detail || JSON.stringify(requestError.response?.data) || 'Unable to update this task.')
    }
  }

  return (
    <div className="container mt-5">
      <h2 className="text-light mb-4">
        Update Task
      </h2>

      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {loading ? <p className="text-light">Loading task...</p> : <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Task Title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          maxLength={50}
          required
        />

        <textarea
          className="form-control mb-3"
          placeholder="Description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          maxLength={2000}
        ></textarea>

        <label className="text-light mb-3 d-block">
          <input
            type="checkbox"
            className="me-2"
            checked={isCompleted}
            onChange={(event) => setIsCompleted(event.target.checked)}
          />
          Completed
        </label>

        <button type="submit" className="btn btn-warning">
          Update Task
        </button>
      </form>}
    </div>
  )
}

export default UpdateTodo