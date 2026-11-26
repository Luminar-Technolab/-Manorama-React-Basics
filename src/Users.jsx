import { useEffect, useState } from "react"

export function Users({parentData}){
    // console.log("Inside User Component");
    
    // console.log(parentData);
    
    const [usersList,setUsersList] = useState([])
    const [loading,setLoading] = useState(true)
    const [error,setError] = useState("")
    

console.log(usersList);

    useEffect(()=>{
        //api call
        const controller = new AbortController()
        async function fetchUsers() {
            try{
                const response = await fetch("https://jsonplaceholder.typicode.com/users",{signal:controller.signal})
                if(!response.ok){
                    throw new Error("Failed to fetch Users")
                }
                const data = await response.json()
                setUsersList(data)
            }catch(err){
                if(err.name!=="AbortError")
               { setError(err.message)}
            }finally{
                setLoading(false)
            }
        }
        fetchUsers()
        return ()=>{
            controller.abort()
        }
    },[])

    if(loading) return <p>Loading ....</p>
    if(error) return <p> {error} </p>
    const showData = ()=>{
        alert(`Parent Data : ${parentData}`)
    }
    
    return (
        <div>
            <h1>User List</h1>
            <ol>
                {
                    usersList?.map(user=>(
                        <li key={user?.id}> {user?.name} </li>
                    ))
                }
            </ol>

            <button onClick={showData} className="btn-success">Show Details</button>
            <h2> Data from Parent Component : {parentData}</h2>
        </div>
    )
}