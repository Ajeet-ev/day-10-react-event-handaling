import { useState } from "react";

function App(){
  const [employee, setEmployee] =useState({
    name:"",
    role:"",
    company:""
  })
  function handlChange(event){
    const {name, value} = event.target;

    setEmployee({

      ...employee, [name]:value
    })
  }

  function handlerform(event){
    event.preventDefault();
    if(employee.name.trim() === "" || employee.role.trim() === "" || employee.company.trim() === ""){
      alert("pls fill details");
      return;
    }
    alert(`name${employee.name} role ${employee.role}  company ${employee.company}`)
    setEmployee({
      name:"",
      role:"",
      company:""
    })
  }
 
  return(
    <>
    <h2>employee form</h2>
      <form  onSubmit={handlerform}>
        <input type="text" placeholder="enter your name" name="name" value={employee.name} onChange={handlChange}/>
        <input type="text" placeholder="enter your role" name="role" value={employee.role} onChange={handlChange} />
        <input type="text" placeholder="enter your company" name="company" value={employee.company} onChange={handlChange} />
        <button type="submit">add</button>
      </form>
      </>
  )
}
export default App;