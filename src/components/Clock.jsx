import { useState, useEffect } from 'react'

const Clock = () => {
    // init val is current time
    const [time, setTime] = useState(new Date())

    useEffect(() => {
        // updates time id every sec    
        const id = setInterval(() => {
            setTime(new Date())
        }, 1000)
        
        // clears interval so there aren't multiple instance running
        return () => {
            clearInterval(id)
        }
    }, [])
    // repeats once after page render

    /* what happens in order:
    1. react calls component function (renders it)
    2. react updates page/DOM
    3. browser paints screen for user
    4. react runs your effects setup
    
    after that every time the component re-renders, react checks the dependency array
    if smth in it changed, react runs the old cleanuo and new setup
    if nothing changed, skip effect
    when component leaves screen (unmounts) react runs cleanup one last time */
    
    return (
        <>
            <h1>{time.toLocaleDateString()}</h1>
            <h1>{time.toLocaleTimeString()}</h1>    
        </>
    )
}

export default Clock