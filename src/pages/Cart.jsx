import { useState, useEffect } from "react";
import { useCart } from "@/src/context/CartContext";
import { Button } from "@/components/ui/button";
import { X, Minus, Plus } from "lucide-react";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getTotalItems, getTotalPrice } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Auto-open cart when items are added
  useEffect(() => {
    if (getTotalItems() > 0) {
      setIsCartOpen(true);
    }
  }, [getTotalItems()]);

  const handleRemove = (id) => {
    removeFromCart(id);
  };

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(id);
    } else {
      updateQuantity(id, newQuantity);
    }
  };

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>
      
      {cart.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-gray-500 mb-4">Your cart is empty</p>
          <Button asChild>
            <a href="/products">Continue Shopping</a>
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center space-x-4">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-16 h-16 object-contain rounded"
                />
                <div>
                  <h3 className="font-medium">{item.name}</h3>
                  <p className="text-primary font-semibold">₹{item.price}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <button 
                  onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                  className="p-1 rounded-full hover:bg-gray-100"
                >
                  <Minus size={16} />
                </button>
                <span className="w-8 text-center">{item.quantity}</span>
                <button 
                  onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                  className="p-1 rounded-full hover:bg-gray-100"
                >
                  <Plus size={16} />
                </button>
                
                <button 
                  onClick={() => handleRemove(item.id)}
                  className="ml-4 p-1 text-red-500 hover:bg-red-50 rounded-full"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
          ))}
          
          <div className="border-t pt-4 mt-6">
            <div className="flex justify-between text-lg font-semibold">
              <span>Total: </span>
              <span>₹{getTotalPrice().toFixed(2)}</span>
            </div>
            
            <div className="mt-6 space-y-3">
              <Button className="w-full">Proceed to Checkout</Button>
              <Button variant="outline" className="w-full" asChild>
                <a href="/products">Continue Shopping</a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;