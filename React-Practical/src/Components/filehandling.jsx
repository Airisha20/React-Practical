import React, {useState} from 'react'

const NameDisplay = () => {
    const [name, setName] = useState('');

    return(
        <div>
            <h2>Enter your name here:
                <input type = "text" value = {name} onChange = {(e) => setName(e.target.value)} />
            </h2>
            <div>
                {name && <p>Hello, <strong>{name}</strong>! Welcome!</p>}
                {!name && <p>Name will appear here as you type...</p>}
            </div>
        </div>
    )
}

export default NameDisplay
