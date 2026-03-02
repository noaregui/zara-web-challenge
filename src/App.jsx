import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import PhoneList from "./pages/PhoneList";
import PhoneDetail from "./pages/PhoneDetail";
import Cart from "./pages/Cart";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<PhoneList />} />
        <Route path="/phone/:id" element={<PhoneDetail />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  );
}

export default App;
