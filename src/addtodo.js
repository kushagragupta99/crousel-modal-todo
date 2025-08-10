import { useState, useContext, useCallback } from "react";
import { MyContext } from "./usecontext";
import "./modal.css";

const Addtodo = () => {
  const { addTodo, setShowModal } = useContext(MyContext);
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      addTodo(inputValue);
      setInputValue("");
    },
    [addTodo, inputValue]
  );

  const handleCancel = useCallback(() => {
    setShowModal(false);
    setInputValue("");
  }, []);

  return (
    <div className="modalStyle">
      <div className="modalContentStyle">
        <h2>Add Todo</h2>
        <form onSubmit={handleSubmit}>
          <label>Add Todo</label>
          <input
            type="text"
            placeholder="Add todo"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            style={{ padding: "5px", marginRight: "10px" }}
          />
          <button type="submit">Add</button>
          <button type="button" onClick={handleCancel} style={{ marginLeft: "10px" }}>
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};

export default Addtodo;