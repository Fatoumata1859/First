    function TodoList({todos, ontoggle}) {
        return(
            <div>
                <ul>
                    {todos.map(todo =>(
                        <li>
                                <input type="checkbox" checked={todo.done} onChange={()=> ontoggle(todo.id)}/>
                                <span>
                                    {todo.test}
                                </span>
                        </li>

                    ))}
                </ul>

            </div>
        )
        
    }export default TodoList;