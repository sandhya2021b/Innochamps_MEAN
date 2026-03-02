import logo from './logo.svg';
import './App.css';
import { use, useEffect } from 'react';
import { useState } from 'react';
import UserList from './components/UserList';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  function fetchUsers() {
    setLoading(false);
    setError(null);

    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => { 
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json(); 
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
    }

    const filteredUsers = users.filter(user => 
        user.name.toLowerCase().includes(search.toLowerCase())
    );
    
  return (
    <div className="App">
        <h1>User List</h1>
        <input 
            type="text" 
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
        />  

        <button onClick={fetchUsers}>Refresh Users</button>

        {loading && <p>Loading users...</p>}
        {error && <p style={{color: 'red'}}>Error: {error}</p>}

        {!loading && !error && <UserList users={filteredUsers} />}
    </div>
  );
}

export default App;
