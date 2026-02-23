

const Task=({task, onToggle, onEdit, onDelete})=>{
    



    return(
            <li>
      <span
        onClick={() => onToggle(task.id)}
      >
        {task.description}
      </span>

      <button onClick={() => onEdit(task)}>
        Edit
      </button>

      <button onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </li>
    )
}
export default Task
