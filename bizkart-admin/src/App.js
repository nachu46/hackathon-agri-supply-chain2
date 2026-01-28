import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Farmers from "./pages/Farmers";
import Products from "./pages/Products";
import Orders from "./pages/Orders";
import Franchises from "./pages/Franchises";
import Wholesalers from "./pages/Wholesalers";
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/farmers" element={<Farmers />} />
        <Route path="/products" element={<Products />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/franchises" element={<Franchises />} />
<Route path="/wholesalers" element={<Wholesalers />} />
      </Routes>
    </BrowserRouter>
  );
}
