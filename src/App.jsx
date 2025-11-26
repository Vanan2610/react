import AppRoutes from "@/src/routes"
import { CartProvider } from "@/src/context/CartContext"

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen">
        <AppRoutes />
      </div>
    </CartProvider>
  )
}