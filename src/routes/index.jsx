import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "@/src/pages/Home"
import Products from "@/src/pages/Products"
import SingleProduct from "@/src/pages/SingleProduct"
import Category from "@/src/pages/Category"
import Account from "@/src/pages/Account"
import Cart from "@/src/pages/Cart"
import Navbar from "@/src/components/layout/Navbar"
import BottomNav from "@/src/components/layout/BottomNav"

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <div className="pb-16"> {/* Space for bottom navigation */}
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<SingleProduct />} />
          <Route path="/category" element={<Category />} />
          <Route path="/account" element={<Account />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </div>
      <BottomNav />
    </BrowserRouter>
  )
}