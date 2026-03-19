import { useState } from 'react';
import './App.css';

function App() {
  const [userName, setUserName] = useState('');
  const [userList, setUserList] = useState([]);

  const handleAdd = () => {
    if (userName.trim() !== '') {
      setUserList([...userList, userName]);
      setUserName('');
    }
  };

  return (
    <div className="App">
      <h1>Hello World</h1>
      <div>
        <input
          type="text"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          placeholder="Enter name"
        />
        <button onClick={handleAdd}>Add</button>
      </div>
      <div>
        <h2>User List</h2>
        <ul>
          {userList.map((user, index) => (
            <li key={index}>{user}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
