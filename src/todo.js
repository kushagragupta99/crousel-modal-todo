import { useContext, useMemo } from "react";
import { MyContext } from "./usecontext";
import Addtodo from "./addtodo";
import Updatetodo from "./updateTodo";

const Todos = () => {
  const { todo, setShowModal, showModal, deleteTodo, startUpdate, showModalUpdate } =
    useContext(MyContext);

  // Memoize the todo list rendering to prevent re-renders when other context values change
  const todoList = useMemo(
    () =>
      todo.map((todos, index) => (
        <li key={index} style={{ margin: "10px 0" }}>
          {todos}
          <button onClick={() => deleteTodo(index)} style={{ marginLeft: "10px" }}>
            Delete
          </button>
          <button
            onClick={() => startUpdate(index, todos)}
            style={{ marginLeft: "10px" }}
          >
            Update
          </button>
        </li>
      )),
    [todo, deleteTodo, startUpdate]
  );

  return (
    <div>
      <button onClick={() => setShowModal(true)}>Add</button>
      {showModal && <Addtodo />}
      {showModalUpdate && <Updatetodo />}
      <div>
        <h2>Todo List</h2>
        <ul>{todoList}</ul>
      </div>
    </div>
  );
};

export default Todos;