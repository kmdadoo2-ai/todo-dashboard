import { useEffect, useState } from "react";
import "./App.css";

const initialTodos = [
  { id: 1, text: "기획안 정리하기", completed: false },
  { id: 2, text: "운동하기", completed: true }
];

function App() {
  const [todos, setTodos] = useState(loadTodos);
  const [errorMessage, setErrorMessage] = useState("");

  const totalCount = todos.length;
  const completedCount = todos.filter((todo) => todo.completed).length;
  const activeCount = totalCount - completedCount;

  const [newTodoText, setNewTodoText] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function loadTodos() {
    const savedTodos = localStorage.getItem("todos");

    if (!savedTodos) {
      return initialTodos;
    }

    try {
      return JSON.parse(savedTodos);
    } catch {
      return initialTodos;
    }
  }

  function handleAddTodo(event) {
    event.preventDefault();

    const trimmedText = newTodoText.trim();

    if (trimmedText === "") {
      setErrorMessage("할 일을 입력한 뒤 추가해 주세요.");
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: trimmedText,
      completed: false
    };

    setTodos([newTodo, ...todos]);
    setNewTodoText("");
    setErrorMessage("");
  }

  function handleToggleTodo(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function handleDeleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  return (
    <main className="app">
      <section className="hero">
        <div>
          <p className="eyebrow">Today Dashboard</p>
          <h1>나의 할 일 대시보드</h1>
          <p>오늘 해야 할 일을 한 화면에서 정리해 보세요.</p>
        </div>
      </section>

      <section className="stats" aria-label="할 일 통계">
        <div className="stat-card">
          <span>전체</span>
          <strong>{totalCount}</strong>
        </div>
        <div className="stat-card">
          <span>진행 중</span>
          <strong>{activeCount}</strong>
        </div>
        <div className="stat-card">
          <span>완료</span>
          <strong>{completedCount}</strong>
        </div>
      </section>

      <section className="todo-panel">
        <div className="panel-header">
          <div>
            <h2>오늘의 할 일</h2>
            <p>새 할 일을 추가하고 완료 상태를 관리하세요.</p>
          </div>
          <span className="task-count">{activeCount}개 남음</span>
        </div>
        <form className="todo-form" onSubmit={handleAddTodo}>
          <input
            type="text"
            value={newTodoText}
            onChange={(event) => setNewTodoText(event.target.value)}
            placeholder="할 일을 입력하세요"
            aria-label="새 할 일"
          />
          <button type="submit">추가</button>
        </form>
        {errorMessage && <p className="error-message">{errorMessage}</p>}
        {todos.length === 0 ? (
          <div className="empty-state">
            <h3>아직 등록된 할 일이 없습니다.</h3>
            <p>위 입력창에 오늘 할 일을 추가해 보세요.</p>
          </div>
        ) : (
          <ul className="todo-list">
            {todos.map((todo) => (
              <li key={todo.id} className={todo.completed ? "done" : ""}>
                <span className="todo-text">{todo.text}</span>
                <div className="todo-actions">
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => handleToggleTodo(todo.id)}
                  >
                    {todo.completed ? "되돌리기" : "완료"}
                  </button>
                  <button
                    type="button"
                    className="danger-button"
                    onClick={() => handleDeleteTodo(todo.id)}
                  >
                    삭제
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default App;
