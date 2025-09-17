import React, { useState } from "react";

function Ex1() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const add = () => {
    if (!task.trim()) return;
    setTasks([...tasks, task]);
    setTask("");
  };

  const remove = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h2> Danh sách công việc</h2>
      <input
        type="text"
        placeholder="Nhập công việc..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && add()}
      />
      <button onClick={add}>Thêm</button>

      <ul>
        {tasks.map((item, index) => (
          <li key={index}>
            {item} <button onClick={() => remove(index)}>Xóa</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Ex1;
