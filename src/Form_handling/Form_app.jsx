import { useState } from "react"


const Form_app = () => {

  const [form, setform] = useState({name:"sunny",password:"12345",email:"sunny@123.gmail.com "})
  function formHandle(e){
    e.preventDefault()
  
    console.log("1------.....-----rerander----")
    console.log(form)
  
  }

  function HandleInput(e){
    let {name,value}=e.target

    console.log(name,value)

    setform((prev)=>({...prev, [name]:value}))
  }
  return (
     <>
      <div className="bg-blue-300">
        <h1>React in the form </h1>
        <form action="" onSubmit={formHandle}>
             <label htmlFor="">Name: </label>
             <input type="text"  onInput={HandleInput}
              name="name"
              value={form.name}
             />
             <br />

             <label htmlFor="">Email: </label>
             <input type="email" onInput={HandleInput} 
              name="email"
              value={form.email}
              />
             <br />

             <label htmlFor="">Password</label>
             <input type="password"  onInput={HandleInput}
             name="password"
             value={form.password}
             />
             <br /> 
             <button>Submit </button>
        </form>
    </div>
     </>
  )
}

export default Form_app

