import React from 'react'
import { useNavigate } from 'react-router-dom'

function ErrorPage() {
    const Navigate =  useNavigate()
  return (
    <>
    <h1>404 not found</h1>
    <button onClick={() => Navigate("/")}>Click to go back</button>
    </>

  )
}

export default ErrorPage