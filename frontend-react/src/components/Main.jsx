import React from 'react'
import Button from './Button'

const Main = () => {
  return (
    <>
    <div className='container container text-center mt-5'>
        <div className='p-5 text-light bg-light-dark rounded'>
            <h1 className='text-light center'>The task system youll actually stick with</h1>
            <h5 className='text-light '>Capture tasks from anywhere and put routines on repeat. Todoist keeps everyone on schedule – no chasing required.</h5>
          
            <br />

            <Button text='Explore Now' class='btn-outline-info' url ='/login'/>
        </div>
    </div></>
  )
}

export default Main