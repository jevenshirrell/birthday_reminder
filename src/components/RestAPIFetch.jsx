import { useState, useEffect } from 'react'

const RestAPIFetch = () => {
    const [data, setData] = useState([])
    const [error, setError] = useState(false)

    async function fetchData() {
        try {
            const res = await fetch("https://api.restful-api.dev/objects")
            if (!res.ok) {
                throw new Error(`HTTP ${res.status}`)
            }
            const tempData = await res.json()
            setData(tempData)
        } catch (err) {
            setError(err)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])
    

    return (
        <div>
            {data.map((obj, index) => (
                <p key={index}>{JSON.stringify(obj)}</p>
            ))}
            {error && <p>{error.message}</p>}
        </div>
    )
}

export default RestAPIFetch