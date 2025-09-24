// import '<./App.css';
import {BrowserRouter as Router, Routes, Route, Navigate} from "react-router-dom"
// import { Navigate } from "react-router-dom";
import Signup from './pages/Signup';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';


function App() {
  function PrivateRoute({children}){
  const token = localStorage.getItem("token")
  return token ? children : <Navigate to="/signIn"/>
}
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Signup/>}/> {/* Default page */}
        <Route path="/signIn" element={<Login/>}/>
        <Route path="/dashboard" element={<PrivateRoute><Dashboard/></PrivateRoute>}/> 
      </Routes>
    </Router>
  );
}

export default App;
