import {useState} from 'react';
const App = () => {
    const [message, setMessage] = useState('') ;

    const handleChange = event => {
        setMessage(event.target.value) ;
    }

    const handleClick = event => {
        event.preventDefault();

        console.log('old value: ', message);
        setMessage('New Value') ;
    }

    return(
        <dev>
            <input
                type="text"
                id="message"
                name="message"
                onChange={handleChange}
                value={message}
            />

            <h2> Message : {message} </h2>
            <button onClick={handleClick}> Click</button>
        </dev>
    )
}

export default App ;
