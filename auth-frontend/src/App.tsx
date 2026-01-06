import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/login";
import AuthUsers from "./pages/authUsers";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<AuthUsers />} />
        <Route path="/login" element={<Login />} />
        <Route path="/auth-users" element={<AuthUsers />} />
      </Routes>
    </BrowserRouter>
  );
}
