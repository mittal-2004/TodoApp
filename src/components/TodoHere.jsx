import { useState } from "react";
function TodoHere({onNewItem}){

const[todoName,setTodoName]=useState();
const[dueDate,setDueDate]=useState();
  const handleNameChange=(event)=>
  {setTodoName(event.target.value)

  }
  const handleDateChange=(event)=>{
    setDueDate(event.target.value)
  }

 const handleAddButtonClicked=()=>{
  onNewItem(todoName,dueDate);
  setDueDate("");
  setTodoName("");
 };

    return( 
    
    <div className="row">
    <div className="col-sm-4"><input type="text" placeholder="Enter Todo Here"onChange={handleNameChange} value={todoName}></input></div>
    <div className="col-sm-4"><input type="date" onChange={handleDateChange} value={dueDate}></input> </div>
    <div className="col-sm-2"><button className="btn btn-success add-button 
    " onClick={handleAddButtonClicked}>Add</button></div>
    
  </div>

    );
}
export default TodoHere;