import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { useCart } from "@/src/context/CartContext"

export default function CartDrawer({ open, setOpen }) {
  const { cart, removeFromCart } = useCart()

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Your Cart</SheetTitle>
        </SheetHeader>
        <div className="mt-4 space-y-4">
          {cart.length === 0 && <p>No items in cart</p>}
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between items-center border-b pb-2">
              <span>{item.name} x {item.qty}</span>
              <Button size="sm" variant="destructive" onClick={() => removeFromCart(item.id)}>
                Remove
              </Button>
            </div>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  )
}
