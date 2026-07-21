import { useState } from "react";

function TaskInput() {
  const [inputText, setInputText] = useState<string>("");
  const [displayedTask, setDisplayedTask] = useState<string>("");

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputText(event.target.value);
  };

  const handleAddTask = () => {
    setDisplayedTask(inputText);
    setInputText("");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900">
      <div className="w-full max-w-md rounded-xl bg-green-900 p-6 shadow-lg">
        <h1 className="mb-4 text-2xl font-bold text-center text-gray-100">
          Task Manager
        </h1>

        <input
          type="text"
          value={inputText}
          onChange={handleInputChange}
          placeholder="Enter a task..."
          className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-300"
        />

        <button
          onClick={handleAddTask}
          className="mt-4 w-full rounded-lg  bg-white py-2 text-black font-medium transition hover:bg-blue-500 active:scale-95"
        >
          Add Task
        </button>

        <div className="mt-6 rounded-lg bg-gray-50 p-4">
          <p className="text-gray-700">
            <span className="font-semibold">Current Task:</span>{" "}
            {displayedTask || "No task added yet."}
          </p>
        </div>
      </div>
    </div>
  );
}

export default TaskInput;
