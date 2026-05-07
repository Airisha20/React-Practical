import React, { useState } from 'react';
import FileHandling from '../Components/filehandling';
const Home = () => {
  return (
    <div>
        <h1>Welcome to The Home Page</h1>


        <button onClick={() => window.location.href = ('/')}>
            Home
        </button>
        <button onClick={() => window.location.href = ('/about')}>
            About
        </button>
        <button onClick={() => window.location.href = ('/contact')}>
            Contact
        </button>

        <FileHandling />
    </div>
  )
}
export default Home;