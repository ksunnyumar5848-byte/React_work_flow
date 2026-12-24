
import './App.css'
import { useState } from 'react'

console.log("outside the componet ")
function App() {


console.log("inside the compoents ")

 const [first, setfirst] = useState(0)

 function HandelInce(){
   
  setfirst(first+1)
 }
  function HandelDnce(){
   
  setfirst(first-1)
 }
  return (
  <>
     <div>
        <h1 className='bg-blue-300 text-2xl '>Hello sunny you Learn and Build the react </h1>
     </div>

     <div>
         <button onClick={HandelInce}>Incremetn : {first}</button>
         <br />
         <button onClick={HandelDnce}>Dcrement : {first} </button>
     </div>
  </>
  )

  
}



export default App
