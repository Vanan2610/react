import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ProductDrawer from "@/src/components/product/ProductDrawer";
import { useCart } from "@/src/context/CartContext";

// Sample data - you can replace this with real data
const categories = [
  { id: 1, name: "Electronics", image: "https://placehold.co/100x100?text=Electronics" },
  { id: 2, name: "Clothing", image: "https://placehold.co/100x100?text=Clothing" },
  { id: 3, name: "Home & Kitchen", image: "https://placehold.co/100x100?text=Home" },
  { id: 4, name: "Books", image: "https://placehold.co/100x100?text=Books" },
  { id: 5, name: "Beauty", image: "https://placehold.co/100x100?text=Beauty" },
  { id: 6, name: "Sports", image: "https://placehold.co/100x100?text=Sports" },
  { id: 7, name: "Toys", image: "https://placehold.co/100x100?text=Toys" },
  { id: 8, name: "Automotive", image: "https://placehold.co/100x100?text=Auto" },
];

// Sample products data
const products = [
  { id: 1, name: "Smartphone", price: 29999, image: "https://placehold.co/200x200?text=Phone", categoryId: 1 },
  { id: 2, name: "Laptop", price: 59999, image: "https://placehold.co/200x200?text=Laptop", categoryId: 1 },
  { id: 3, name: "T-Shirt", price: 599, image: "https://placehold.co/200x200?text=T-Shirt", categoryId: 2 },
  { id: 4, name: "Jeans", price: 1299, image: "https://placehold.co/200x200?text=Jeans", categoryId: 2 },
  { id: 5, name: "Blender", price: 3999, image: "https://placehold.co/200x200?text=Blender", categoryId: 3 },
  { id: 6, name: "Microwave", price: 8999, image: "https://placehold.co/200x200?text=Microwave", categoryId: 3 },
  { id: 7, name: "Fiction Novel", price: 399, image: "https://placehold.co/200x200?text=Book", categoryId: 4 },
  { id: 8, name: "Science Book", price: 799, image: "https://placehold.co/200x200?text=Science", categoryId: 4 },
  { id: 9, name: "Face Cream", price: 899, image: "https://placehold.co/200x200?text=Cream", categoryId: 5 },
  { id: 10, name: "Shampoo", price: 349, image: "https://placehold.co/200x200?text=Shampoo", categoryId: 5 },
  { id: 11, name: "Tennis Racket", price: 4999, image: "https://placehold.co/200x200?text=Racket", categoryId: 6 },
  { id: 12, name: "Yoga Mat", price: 1299, image: "https://placehold.co/200x200?text=Yoga", categoryId: 6 },
];

const CategoryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState(1);
  const [productDrawer, setProductDrawer] = useState({ isOpen: false, product: null });
  const { addToCart } = useCart();

  const filteredProducts = products.filter(product => product.categoryId === selectedCategory);

  const handleProductClick = (product) => {
    setProductDrawer({ isOpen: true, product });
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    setProductDrawer({ isOpen: false, product: null });
  };

  return (
    <div className="h-[calc(100vh-100px)] flex flex-col">
      <div className="p-4 border-b">
        <h1 className="text-2xl font-bold">Categories</h1>
      </div>
      
      <div className="flex flex-1 overflow-hidden">
        {/* Categories sidebar with scroll */}
        <div className="w-1/5 border-r overflow-y-auto">
          <div className="p-4">
            <h2 className="font-semibold mb-3">Categories</h2>
            <div className="space-y-2">
              {categories.map(category => (
                <div
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedCategory === category.id
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img 
                      src={category.image} 
                      alt={category.name} 
                      className="w-8 h-8 object-contain rounded"
                    />
                    <span>{category.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Products grid with scroll */}
        <div className="w-4/5 overflow-y-auto">
          <div className="p-4">
            <h2 className="font-semibold text-xl mb-4">
              {categories.find(cat => cat.id === selectedCategory)?.name} Products
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filteredProducts.map(product => (
                <Card 
                  key={product.id} 
                  className="rounded-xl shadow hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => handleProductClick(product)}
                >
                  <CardContent className="p-4 flex flex-col items-center">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="h-32 w-32 object-contain rounded-lg" 
                    />
                    <h3 className="mt-2 text-lg font-semibold text-center">{product.name}</h3>
                    <p className="text-primary font-semibold">₹{product.price}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {filteredProducts.length === 0 && (
              <div className="text-center py-10 text-gray-500">
                No products available in this category
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Product Drawer */}
      {productDrawer.product && (
        <ProductDrawer
          product={productDrawer.product}
          isOpen={productDrawer.isOpen}
          onOpenChange={(open) => setProductDrawer({ ...productDrawer, isOpen: open })}
          onAddToCart={handleAddToCart}
        />
      )}
    </div>
  );
};

export default CategoryPage;