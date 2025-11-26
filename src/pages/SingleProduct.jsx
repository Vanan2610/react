import { useParams } from 'react-router-dom';
import { products } from '@/src/data/products';
import { useCart } from '@/src/context/CartContext';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';

export default function SingleProduct() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  
  useEffect(() => {
    const foundProduct = products.find(p => p.id === parseInt(id));
    setProduct(foundProduct || null);
  }, [id]);
  
  if (!product) {
    return (
      <div className="p-6 flex justify-center items-center h-64">
        <h2 className="text-2xl font-bold">Product not found</h2>
      </div>
    );
  }
  
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-1/2">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-96 object-contain rounded-xl"
          />
        </div>
        
        <div className="md:w-1/2">
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          <p className="text-2xl font-semibold text-primary mb-4">₹{product.price}</p>
          
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Description</h3>
            <p className="text-muted-foreground">
              This is a high-quality {product.name} that offers excellent comfort and durability. 
              Perfect for everyday use and made with premium materials.
            </p>
          </div>
          
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Details</h3>
            <ul className="text-muted-foreground list-disc pl-5 space-y-1">
              <li>Premium quality material</li>
              <li>Durable and long-lasting</li>
              <li>Easy to maintain</li>
              <li>Available in multiple sizes</li>
            </ul>
          </div>
          
          <div className="flex gap-4">
            <Button 
              className="flex-1" 
              onClick={() => addToCart({...product, quantity: 1})}
            >
              Add to Cart
            </Button>
            <Button variant="outline" className="px-6">
              Buy Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}