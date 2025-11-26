import { Link } from "react-router-dom"

export default function Home() {
  return (
    <div className="p-6 text-center min-h-screen">
      <h1 className="text-3xl font-bold">Welcome to MyShop 🛍️</h1>
      <p className="mt-2 text-muted-foreground">Browse our amazing products</p>
      <Link to="/products" className="text-blue-500 underline mt-4 block">
        Go to Products →
      </Link>
    </div>
  )
}