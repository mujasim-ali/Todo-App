// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

import { useEffect, useState } from "react";
import { Navbar } from "./components/navbar";
import { v4 as uuidv4 } from "uuid";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [showFinished, setshowFinished] = useState(false)

  useEffect (()=> {
    let todoLS = localStorage.getItem("todos");
    if(todoLS){
      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }
  }, [])


  const saveToLocalStorage = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
  };

  // useEffect(() => {
  //   let todoLS = localStorage.getItem("todos");
  //   if (todoLS) {
  //     try {
  //       let parsedTodos = JSON.parse(todoLS);
  //       if (Array.isArray(parsedTodos)) {
  //         setTodos(parsedTodos);
  //       } else {
  //         setTodos([]); // fallback if data is corrupted
  //       }
  //     } catch (err) {
  //       console.error("Error parsing todos from localStorage", err);
  //       setTodos([]); // fallback in case of JSON parse error
  //     }
  //   }
  // }, []);

  const handleAdd = () => {
    if (todo.trim().length === 0) {
      alert("Please write something");
      return; // stop execution here
    }
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }]);
    setTodo("");
    saveToLocalStorage();
  };

  const handleEdit = (e, id) => {
    let t = todos.filter((i) => i.id === id);
    setTodo(t[0].todo);
    let newTodos = todos.filter((item) => {
      return item.id !== id;
    });
    setTodos(newTodos);
    saveToLocalStorage();
  };

  const handleDelete = (e, id) => {
    let newTodos = todos.filter((item) => {
      return item.id !== id;
    });
    setTodos(newTodos);
    saveToLocalStorage();
  };

  const handleChange = (e) => {
    setTodo(e.target.value);
  };

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex((item) => {
      return item.id === id;
    });
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos);
    saveToLocalStorage();
  };

  const toggleShowFinished = () => {
    setshowFinished(!showFinished);
  }

  return (
    <>
      <Navbar />
      <div className="mx-3 md:container md:mx-auto my-5 rounded-xl p-5 bg-[#201F1F] text-white min-h-[80vh] md:w-1/2 ">
        <div className="addTodo my-3 flex flex-col gap-4">
          <h2 className="text-xl font-bold mb-2 text-center ">To.DO Tasks</h2>
          <input
            onChange={handleChange}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleAdd(); 
              }
            }}
            value={todo}
            className="border-white border-1 rounded-lg w-full"
            type="text"
          />
          <button
            onClick={handleAdd}
            className={`p-3 py-1 text-black text-sm font-bold rounded-md cursor-pointer
    ${
      todo.trim().length === 0
        ? "bg-gray-400 cursor-not-allowed"
        : "bg-[#0AB6AB] hover:bg-[#0AB6]"
    }`}
          >
            OK
          </button>
        </div>
        {/* <input onChange={toggleShowFinished} type="checkbox" checked = {showFinished} />  */}
        <h2 className="text-lg font-bold">Your Tasks</h2>
        <div className="todos">
          {todos.length == 0 && <div className="m-5">No todos to display</div>}
          {todos.map((item) => {
            return (showFinished || !item.isCompleted) &&
              <div
                key={item.id}
                className="todo flex md:w-full justify-between my-4 "
              >
                <div className="flex gap-5">
                  <input
                    onChange={handleCheckbox}
                    checked={item.isCompleted}
                    type="checkbox"
                    name={item.id}
                    id=""
                  />
                  <div className={item.isCompleted ? "line-through" : ""}>
                    {item.todo}
                  </div>
                </div>
                <div className="buttons flex h-full">
                  <button
                    onClick={(e) => {
                      handleEdit(e, item.id);
                    }}
                    className="p-3 py-1 text-black text-sm font-bold bg-[#0AB6AB] mx-1 rounded-md bg-[#0AB6AB]-md hover:bg-[#0AB6] cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    onClick={(e) => {
                      handleDelete(e, item.id);
                    }}
                    className="p-3 py-1 text-black text-sm font-bold bg-[#0AB6AB] mx-1 rounded-md hover:bg-[#0AB6] cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            
          })}
        </div>
        <button className="bg-[#0AB6AB] text-black font-bold p-3 py-1 my-2 mb-4 rounded-md hover:bg-[#0AB6] cursor-pointer
        w-1/2 block mx-auto" onClick={toggleShowFinished} value={showFinished} >Show All Finished Todos</button>
      </div>
    </>
  );
}

export default App;
