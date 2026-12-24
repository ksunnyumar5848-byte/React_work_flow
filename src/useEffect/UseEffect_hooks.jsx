import { useEffect } from "react"
import { useState } from "react"
const UseEffect_hooks = () => {
 
    const [item, setitem] = useState([])

   useEffect(()=>{
     
   fetch('https://dummyjson.com/product')
   .then((res)=>res.json())
   .then((data)=>{
    console.log(data)

    setitem(data)
   })
   },[])
  return (
  <> 

    <p>item </p>
  
  </>
  )
}

export default UseEffect_hooks