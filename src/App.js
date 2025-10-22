import logo from './logo.svg';
import './App.css';
import UseTodo from './hooks/use_todo';
import TodoForme from './compositions/todoForm';
import TodoList from './compositions/todoList';


function App() {
  const{ addTodo, toggleTodo, todos}= UseTodo();

  return (
    <div className="App">
      <TodoForme onadd={addTodo} />
      <TodoList todos ={todos} ontoggle ={toggleTodo} />

    </div>
  );
}

export default App;
