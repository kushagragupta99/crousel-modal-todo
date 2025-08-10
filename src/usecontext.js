import { createContext, useState, useCallback, useMemo, useEffect } from "react";

export const MyContext = createContext();

export const MyContextProvider = ({ children }) => {
  // Initialize todos from localStorage or default to ["do your work"]
  const [todo, setTodo] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : ["do your work"];
  });
  const [showModal, setShowModal] = useState(false);
  const [showModalUpdate, setShowModalUpdate] = useState(false);
  const [update, setUpdate] = useState({ index: null, value: "" });

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todo));
  }, [todo]);

  const addTodo = useCallback((newTodo) => {
    if (newTodo.trim()) {
      setTodo((prev) => [...prev, newTodo]);
      setShowModal(false); 
    }
  }, []);

  const deleteTodo = useCallback((index) => {
    setTodo((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const updateFunction = useCallback((index, updatedTodo) => {
    if (updatedTodo.trim()) {
      setTodo((prev) => prev.map((todo, i) => (i === index ? updatedTodo : todo)));
      setShowModalUpdate(false);
      setUpdate({ index: null, value: "" });
    }
  }, []);

  const startUpdate = useCallback((index, value) => {
    setUpdate({ index, value });
    setShowModalUpdate(true);
  }, []);

  // Memoize the context value to prevent unnecessary re-renders
  const contextValue = useMemo(
    () => ({
      todo,
      deleteTodo,
      updateFunction,
      addTodo,
      showModal,
      setShowModal,
      startUpdate,
      update,
      setUpdate,
      showModalUpdate,
      setShowModalUpdate,
    }),
    [todo, deleteTodo, updateFunction, addTodo, showModal, startUpdate, update, showModalUpdate]
  );

  return (
    <MyContext.Provider value={contextValue}>
      {children}
    </MyContext.Provider>
  );
};