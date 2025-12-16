import React, {useState} from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrashCan } from '@fortawesome/free-solid-svg-icons';
import { faCirclePlus } from '@fortawesome/free-solid-svg-icons';
import { faPenToSquare } from '@fortawesome/free-solid-svg-icons';
import generateShortId from '../utils/generateShortId';


function Cards() {
  
  const [todos, setTodos] = useState([
  { id: 1, list: "Buy groceries", time: "09:30" },
  { id: 2, list: "Finish homework", time: "11:00" },
  { id: 3, list: "Clean the house", time: "14:00" },
  { id: 4, list: "Workout", time: "16:00" },
  { id: 5, list: "Call David", time: "19:00" },
  ]);

  const [newList, setNewList] = useState('');
  const [newTime, setNewTime] = useState('');

  const addTodo = () => {
    const trimmed = newList.trim();
    if (!trimmed) return;
    const newTodo = { id: generateShortId(), list: trimmed, time: newTime };
    setTodos(prev => [newTodo, ...prev]);
    setNewList('');
    setNewTime('');
  }
  
  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  }

    return (
      <>
      <div className='input-list'>
         <h2>Todays List</h2>

        <div className='add-todo'>
          <input
            className='underline-input'
            value={newList}
            placeholder='What to do?'
            onChange={e => setNewList(e.target.value)}
          />
            <input
            className='underline-input'
            value={newTime}
            placeholder='Time (e.g. 09:30)'
            onChange={e => setNewTime(e.target.value)}
          />
          <button className='add-btn' onClick={addTodo}><FontAwesomeIcon icon={faCirclePlus} /></button>
          </div>
      </div>
      <div className='card-container'>
        { todos.map ((todo) =>{
        return <div key={todo.id} className="todo-card">
          <div className='todo-list'>
              <p>{ todo.list }</p>
          </div>
          <div>
            <p>{ todo.time }</p>
          </div>
           <div>
            <button className="edit"><FontAwesomeIcon icon={faPenToSquare} /></button>
           <button className="delete" onClick={() => deleteTodo(todo.id)}>
            <FontAwesomeIcon icon={faTrashCan} />
           </button>
           </div>
        </div>
      })}
    </div>
      </>
  )
}

export default Cards