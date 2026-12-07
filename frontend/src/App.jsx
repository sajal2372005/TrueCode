import Signup from './Components/Login-Signup/signp.jsx';
import Login from './Components/Login-Signup/Login.jsx';
import { BrowserRouter as Router, Route, Routes, BrowserRouter } from 'react-router-dom';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;