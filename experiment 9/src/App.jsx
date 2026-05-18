import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   
  <div className="container">
      <h1>Registration Form</h1>

      <form>
        <input type="text" placeholder="Enter Name" />

        <input type="email" placeholder="Enter Email" />

        <input type="password" placeholder="Enter Password" />

        <button type="submit">Register</button>
      </form>

      <p className="success">Registration Successful!</p>

      <div className="users">
        <h2>Registered Users</h2>

        <ul>
          <li>ABCD - abcd@gmail.com</li>
        </ul>
      </div>
    </div>


      
    </>
  )
}

export default App