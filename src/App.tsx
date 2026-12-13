import { Routes, Route } from "react-router";
import Home from "./_pages/home";
import Login from "./_pages/login";
import Register from "./_pages/register";
import ProductDetail from "./_pages/productDetail";
import Navbar from "./_components/navbar";
import Footer from "./_components/footer";

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/produit/:id" element={<ProductDetail />} />
          <Route path="/connexion" element={<Login />} />
          <Route path="/inscription" element={<Register />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
