import TaskInput from "./components/taskInput";

function App() {
  return (
    <>
      <main className="bg-green-900 font-mono text-center h-screen text-white">
        <h1>
          Hello TaskFlow 🚀
        </h1>
        <p className="">Learning TypeScript + React</p>
        <TaskInput />
      </main>
    </>
  );
}

export default App;
