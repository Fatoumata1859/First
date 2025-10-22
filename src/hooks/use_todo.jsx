import { useState } from "react";

function UseTodo() {
    const[todos, setTodos]= useState([]);
    const [filter, setFilter]= useState('all');

        const addTodo=(test)=> {
            setTodos([...todos, {
                id: Date.now(),
                test,
                done:false
            }]);
        };
        const toggleTodo=(id)=>{
            setTodos(todos.map(todo =>
                todo.id===id? {...todo, done:!todo.done}:todo
                

           ));
        }
        const filtertodo=filter=== 'all'
            ? todos 
            : todos.filter(todo => filter === 'done'? todo.done: !todo.done );
    
    return{
        addTodo,
        toggleTodo,
        todos: filtertodo,


    };

    
}
export default UseTodo;