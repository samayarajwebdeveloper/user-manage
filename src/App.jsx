import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import UserDetails from "./pages/UserDetails";
import AddUser from "./pages/AddUser";
import EditUser from "./pages/EditUser";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";

function App() {
  const isAuth = localStorage.getItem("auth");

  return (
    <BrowserRouter>
      {isAuth && <Navbar />}

      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/login" element={
          isAuth ? <Navigate to="/dashboard"/> : <Login />
        } />

        <Route path="/dashboard" element={
          <ProtectedRoute><Dashboard /></ProtectedRoute>
        } />

        <Route path="/users" element={
          <ProtectedRoute><Users /></ProtectedRoute>
        } />

        <Route path="/users/:id" element={
          <ProtectedRoute><UserDetails /></ProtectedRoute>
        } />

        <Route path="/add-user" element={
          <ProtectedRoute><AddUser /></ProtectedRoute>
        } />

        <Route path="/edit-user/:id" element={
          <ProtectedRoute><EditUser /></ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;