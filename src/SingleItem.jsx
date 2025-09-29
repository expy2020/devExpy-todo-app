import { useDeleteTask, useEditTask } from "./ReactQueryCustomHook";

const SingleItem = ({item}) => {
    const { deleteTask, isPending } = useDeleteTask();
    const {editTask} = useEditTask();
  return (
    <div className="single-item">
        <input 
        type="checkbox" 
        checked={item.isDone}
        onChange={() => editTask({taskId: item.id, isDone: !item.isDone})}
        />
        <p style={{
            textTransform: "capitalize",
            textDecoration: item.isDone && "line-through"
        }}>{item.title}</p>
        <button 
        className="btn remove-btn" 
        onClick={() => deleteTask({taskId: item.id})} disabled={isPending}>
            delete
        </button>
    </div>
  )
}
export default SingleItem