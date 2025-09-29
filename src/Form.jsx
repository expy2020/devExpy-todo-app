import { useCreateTask } from "./ReactQueryCustomHook";
import { useState } from "react";


const Form = () => {
   
    const {createTask, isPending }= useCreateTask();
    const [newItemName, setNewItemName] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        createTask(newItemName, {
            onSuccess: () => {
                setNewItemName("");
            }
        });
        
    }

  return (
        <form onSubmit={handleSubmit}>
        <h2 style={{marginBottom:"1rem"}}>to-do list</h2>
        <div  className="form-control">
        <input 
        type="text" 
        value={newItemName}
        className="form-input"
        onChange={(e) => setNewItemName(e.target.value)} 
        /> 
        <button type="submit" className="btn" disabled={isPending}>Add task</button>
        </div>
        </form>

  )
}
export default Form