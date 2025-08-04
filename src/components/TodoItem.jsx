function TodoItem( {todoName, todoDate ,onDeleteClick}){
    return(
        
<div className="row g-row">
    <div className="col-sm-4">{todoName}</div>
    <div className="col-sm-4">{todoDate}</div>
    <div className="col-sm-2"><button className="btn btn-danger add-button" onClick={()=>onDeleteClick(todoName)}>Delete</button></div>
    
  </div>
  
    );
}
export default TodoItem;