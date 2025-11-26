import { Link } from "react-router-dom"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import CartDrawer from "./CartDrawer"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="flex justify-between items-center p-4 shadow">
      <Link to="/" className="text-xl font-bold">🛍️ MyShop</Link>
      {/* <div className="flex gap-4">
        <Link to="/products">Products</Link>
        <Button onClick={() => setOpen(true)}>Cart</Button>
      </div>
      <CartDrawer open={open} setOpen={setOpen} /> */}
    </nav>
  )
}