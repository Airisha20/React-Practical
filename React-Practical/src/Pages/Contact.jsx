import React from 'react'

const Contact = () => {
  return (
    <div>
        <h1>Contact us</h1>
        <p>Please reach out to us at +91XXXXXXXXXX</p>
        <button onClick = {() => window.location.href = ('/')}>
            Home
        </button>
        <button onClick = {() => window.location.href = ('/about')}>
            About
        </button>
    </div>
  )
}

export default Contact