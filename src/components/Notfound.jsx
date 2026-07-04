import React from 'react'
import { Link } from 'react-router-dom'

const Notfound = () => {
  return (
    <div>
      
      <h2>Page not Found.</h2>
      <Link to="/" > <button>Go to Home page</button></Link>
    </div>
  )
}

export default Notfound