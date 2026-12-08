import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/layout";
import NotFound from "./pages/NotFound";
import Register from "./pages/Register";
import Login from "./pages/Login";
import TermsAndCondition from "./pages/TermsAndCondition";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />

        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/terms" element={<TermsAndCondition />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
