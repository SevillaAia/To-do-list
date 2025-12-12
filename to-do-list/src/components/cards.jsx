import React, {useState} from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash } from '@fortawesome/free-solid-svg-icons';

function Cards() {
  
  const [todos, setTodos] = useState([
  { id: 1, list: "Buy groceries", time: "09:30" },
  { id: 2, list: "Finish homework", time: "11:00" },
  { id: 3, list: "Clean the house", time: "14:00" },
  { id: 4, list: "Workout", time: "16:00" },
  { id: 5, list: "Call David", time: "19:00" },
  ]);
  
    return (
    <div className='todo-list'>
        <h2>Todays List</h2>
        
        { todos.map ((todo) =>{
        return <div key={todo.id} className="cards_container">
           <p>{ todo.list }</p>
           <p>{ todo.time }</p>
           <FontAwesomeIcon icon={faTrash} className="delete" />
        </div>
      })}
    </div>
  )
}

export default Cards