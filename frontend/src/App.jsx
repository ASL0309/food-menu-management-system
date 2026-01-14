import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import AddMenu from "./pages/AddMenu";
import Navbar from "./components/Navbar";
import EditMenu from "./pages/EditMenu";

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/menu" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/menu" element={<Home />} />
        <Route path="/add-menu" element={<AddMenu />} />
        <Route path="/menu/edit/:id" element={<EditMenu />} />
      </Routes>
    </div>
  );
}

export default App;
