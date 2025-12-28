import { useState } from "react";
function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    const trimmed = newTask.trim();
    if (!trimmed) return;
    const newId = Date.now();
    setTasks((prev) => [...prev, { key: newId, text: trimmed }]);
    setNewTask(""); //يجعل الحقل فارغ بعد اضافة المهمة الجديدة
  };

  return (
    <div className="max-w-md mx-auto p-4 bg-white shadow-lg rounded-lg text-left dark:bg-gray-800 dark:text-gray-100">
      <h1 className="text-xl font-semibold">Add Task to list</h1>
      <div className="flex gap-2">
        <input
          className="flex-1 border rounded px-3 py-2 text-left"
          type="text"
          placeholder="Add Task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          onClick={addTask}
        >
          Add Task
        </button>
      </div>

      <ul className="space-y-2">
        {tasks.map((item) => (
          <li
            key={item.key}
            className="border rounded px-3 py-2 bg-white shadow-sm"
          >
            {item.text}
          </li>
        ))}
        {tasks.length === 0 && (
          <li className="text-gray-500 mt-5 text-sm">No tasks yet</li>
        )}
      </ul>
    </div>
  );
}

export default TodoList;
