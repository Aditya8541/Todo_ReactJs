import { useState, useEffect } from 'react'
import { v4 as uuidv4 } from "uuid";

function App() {

  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  // Load todos from localStorage on mount
  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem("todos"));
    if (savedTodos) {
      setTodos(savedTodos);
    }
  }, []);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleAdd = () => {
    if (todo.trim() === "") return; // prevent empty todo
    setTodos([...todos, { id: uuidv4(), value: todo, isCompleted: false }]);
    setTodo("");
  }

  const handleCheckbox = (id) => {
    const updatedTodos = todos.map((item) =>
      item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
    );
    setTodos(updatedTodos);
  }

  const handleDelete = (id) => {
    const filtered = todos.filter((item) => item.id !== id);
    setTodos(filtered);
  }

  const handleEdit = (id, value) => {
    setTodo(value);
    const filtered = todos.filter((item) => item.id !== id);
    setTodos(filtered);
  }

  return (
    <div className='w-full flex justify-center '>
      <div className='w-[95%] md:w-[80%] lg:w-[50%] md:pl-10 pl-4 lg:pl-15 pb-5 shadow-2xl rounded-md mt-12 md:mt-10  space-y-2 bg-gray-200'>
        <p className='w-full text-center text-xl sm:text-2xl font-semibold mt-2'>✨ Manage your Todo at one place</p>
        <p className='text-lg sm:text-xl font-semibold'>Add a Todo</p>
        <div className='flex gap-6 sm:gap-2'>
          <input 
            type="text" 
            value={todo} 
            onChange={(e) => setTodo(e.target.value)} 
            className='border py-[6px] rounded-md outline-orange-400 px-2 w-[70%] sm:w-[85%]' 
          />
          <button 
            className='px-3 cursor-pointer hover:bg-green-500 py-1 rounded-md bg-green-400' 
            onClick={handleAdd}
          >
            Save
          </button>
        </div>

        {
          todos.length ? (
            <div className='w-full space-y-2'>
              <p className='text-lg sm:text-xl font-semibold'>Your todos</p>
              {todos.map((item) => (
                <div 
                  key={item.id} 
                  className='w-[95%] flex  bg-white rounded-lg px-2  justify-between items-center py-2 md:pr-4'
                >
                  <div className='w-[75%] lg:w-[80%] flex gap-3 items-center justify-start'>
                    <input 
                      type="checkbox" 
                      checked={item.isCompleted} 
                      onChange={() => handleCheckbox(item.id)} 
                    />
                    <p className={item.isCompleted ? "line-through truncate break-words whitespace-normal" : "truncate break-words whitespace-normal"}>
                      {item.value}
                    </p>
                  </div>
                  <div className='flex w-[20%] gap-3 mr-18 md:mr-5 lg:pr-5'>
                    <button 
                      className='bg-green-400 px-3 py-1 cursor-pointer hover:bg-green-500 rounded-md text-white' 
                      onClick={() => handleEdit(item.id, item.value)}
                    >
                      Edit
                    </button>
                    <button 
                      className='bg-red-500 px-3 py-1 cursor-pointer hover:bg-red-600 text-white rounded-md' 
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className='font-semibold text-red-500'>
              Your Todo is Empty
            </p>
          )
        }
      </div>
    </div>
  )
}

export default App
