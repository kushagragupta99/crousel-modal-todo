import { useState, useContext, useCallback } from "react";
import { MyContext } from "./usecontext";
import "./modal.css";

const Updatetodo = () => {
  const { updateFunction, update, setShowModalUpdate } = useContext(MyContext);
  const [input, setInput] = useState(update.value || "");

  const handleUpdate = useCallback(
    (e) => {
      e.preventDefault();
      updateFunction(update.index, input);
    },
    [updateFunction, update.index, input]
  );

  const handleCancel = useCallback(() => {
    setShowModalUpdate(false);
    setInput("");
  }, []);

  return (
    <div className="modalStyle">
      <div className="modalContentStyle">
        <h2>Update Todo</h2>
        <form onSubmit={handleUpdate}>
          <label>Update Todo</label>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Update todo"
            style={{ padding: "5px", marginRight: "10px" }}
          />
          <button type="submit">Update</button>
          <button type="button" onClick={handleCancel} style={{ marginLeft: "10px" }}>
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};

export default Updatetodo;