import TodoItem from "./TodoItem";
import styles from './TodoItems.module.css';
const TodoItems=({todoItems ,onDeleteClick})=>{
    return(
<div className={styles.itemsContainer}>
    {todoItems.map((Item)=>(<TodoItem key={Item.name} todoName={Item.name} todoDate={Item.dueDate} onDeleteClick={onDeleteClick}></TodoItem>))}
   

</div>
);
}

export default TodoItems;