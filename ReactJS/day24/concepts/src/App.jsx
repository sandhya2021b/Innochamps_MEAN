import logo from './logo.svg';
import './App.css';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './components/home';
import User from './components/user';

function App() {
  return (
    <div className="App">
        <nav>
            <ul>
                <li>
                    <Link to="/">Home</Link>
                </li>   
                <li>
                    <Link to="/user">User</Link>
                </li>   
            </ul>
        </nav>
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/user' element={<User />} />
        </Routes>
    </div>
  );
}
export default App;