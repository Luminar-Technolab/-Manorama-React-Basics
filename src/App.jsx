
import Counter from '../Counter'
import TodoList from '../TodoList'
import './App.css'
import StaleClosure from './StaleClosure'
import Timer from './Timer'
import { Users } from './Users'

function App() {

  const username = "Guest"
  const isOnline = true
  const users = [{id:1,name:"user 1"},{id:2,name:"user 2"},{id:3,name:"user 3"}]

  return (
    <>
     <h1 style={{fontSize:20}} className='' >Demo React App</h1>
     <StaleClosure/>
          <Users parentData={username} />

     <Timer/>
     <TodoList/>
     <Counter/>
     <h3>
       {
        username
       }
     </h3>
     <h1> User is {
      isOnline?
      <span>Online</span> : <span>Offline</span>
      } </h1>

     <input type="text" />
     <h1> All Users</h1>
     <ul>
      {
        users.map(item=>(
           <li key={item.id}>{item.name}</li>
        ))
      }
     </ul>
    </>
    
  )
}
//{type:"div",props:{children:[{type:"h1",props:{children:"Demo React App"}}]}}
//JSX 
export default App
