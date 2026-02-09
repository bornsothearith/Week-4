import './App.css'

const TaskItem = (props) => {
  return (
    <div style={{border: '1px solid black', margin:'5px' }}>
      <h3>Task Name: {props.info.name}</h3>
      <h3>Priority: {props.info.priority}</h3>
    </div>
  );
};

function App() {
  const taskData = {id: 101, name: "Buy Milk", priority: "High"};
  return <TaskItem info={taskData} />;
}

export default App;
