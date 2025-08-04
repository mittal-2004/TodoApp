import './App.css'
import AppName from './components/AppName';
import TodoHere from './components/TodoHere';
import TodoItems from './components/TodoItems';
import WelcomeMessage from './components/WelcomeMessage';
import  { useState } from 'react';
function App() {




const[todoItems,setTodoItems]=useState([])


const handleNewItem=(itemName,itemDueDate)=>{
  console.log(`New item added:${itemName} DueDate:${itemDueDate}`);
  const newTodoItems=[...todoItems,{name:itemName,
    dueDate:itemDueDate},
  ];
  setTodoItems(newTodoItems);
}

const handleDeleteItem=(todoItemName)=>{
  console.log(`Item deleted is ${todoItemName}`);
  const newTodoItems=todoItems.filter(item=>item.name!==todoItemName);
  setTodoItems(newTodoItems);
}



  return(<center>
  <AppName></AppName>
  <TodoHere onNewItem={handleNewItem}></TodoHere>
  {todoItems.length===0&&<WelcomeMessage></WelcomeMessage>}
   <TodoItems todoItems={todoItems} onDeleteClick={handleDeleteItem}></TodoItems>
  
  </center>

  );
 
}

export default App
