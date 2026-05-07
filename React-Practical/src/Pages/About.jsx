import React from 'react'

const About = () => {
  return (
    <div>About
        <h1>About us</h1>
        <p>Please Welcome to our APP.</p>
        <button onClick={() => window.location.href = ('/')}>
            Home
        </button>
        <button onClick={() => window.location.href = ('/contact')}>
            Contact
        </button>
    </div>
  )
}

export default About