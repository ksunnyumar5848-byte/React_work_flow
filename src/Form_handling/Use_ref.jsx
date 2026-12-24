import { useRef } from "react"

const Use_ref = () => {


let labelArrtributes=useRef("rebal kit")

  function Signup(e){
   e.preventDefault()
      const data=new FormData(e.target)
      console.log(Object.fromEntries(data))
      console.log(labelArrtributes.current)
     console.log(name.current)
  }

  let name=useRef("sanjay")


  return (
    <>
       <div>
            <h1>Ragistraction Form </h1>
             <form action="" onSubmit={Signup}>
                <label ref={labelArrtributes} htmlFor="">Name : </label>
                <input ref={name} type="text" name="name" />
                <br />

                 <label htmlFor="">Password : </label>
                <input type="password" name="password" />
                <br />

                 <label htmlFor="">Email : </label>
                <input type="email" name="email" />
                <br />

                <button>Submit </button>
             </form>
        </div>
    
    </>
  )
}

export default Use_ref
