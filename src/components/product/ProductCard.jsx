import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useCart } from "@/src/context/CartContext"
import { Link } from "react-router-dom"
import ProductDrawer from "./ProductDrawer";

export default function ProductCard({ id, name, price, image }) {
  const { addToCart } = useCart()
  const [isOpen, setIsOpen] = useState(false);

  const product = { id, name, price, image };

  return (
    <Card className="rounded-xl shadow hover:shadow-md transition-shadow">
      <ProductDrawer 
        product={product}
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        onAddToCart={addToCart}
      >
        <div className="cursor-pointer">
          <CardContent className="p-4 flex flex-col items-center">
            <img src={image} alt={name} className="h-32 w-32 object-cover rounded-lg" />
            <h3 className="mt-2 text-lg font-semibold">{name}</h3>
            <p className="text-muted-foreground">₹{price}</p>
          </CardContent>
        </div>
      </ProductDrawer>
      <div className="px-4 pb-4">
        <Button 
          className="w-full" 
          onClick={() => addToCart({ id, name, price, image })}
        >
          Add to Cart
        </Button>
      </div>
    </Card>
  )
}
