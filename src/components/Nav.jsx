import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <>
    <div className="nav-outer">
        <Link to="/">Register</Link>
        <Link to="/view">View</Link>
    </div>
    </>
  )
}

export default Nav