import { Button } from '@/components/ui/button';
import BasicDrawer from '@/src/components/ui/BasicDrawer';

const ProductDrawer = ({ 
  product, 
  children, 
  isOpen, 
  onOpenChange,
  onAddToCart 
}) => {
  const content = (
    <div>
      <div className="flex justify-center mb-4">
        <img 
          src={product.image} 
          alt={product.name} 
          className="h-64 w-64 object-contain"
        />
      </div>
      
      <div className="mb-4">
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
    </div>
  );

  const footer = (
    <div className="flex flex-col sm:flex-row gap-3">
      <Button 
        className="w-full" 
        onClick={() => {
          onAddToCart({...product, quantity: 1});
        }}
      >
        Add to Cart
      </Button>
      <Button variant="outline" className="w-full">
        Buy Now
      </Button>
    </div>
  );

  return (
    <BasicDrawer 
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      title={product.name}
      description={`₹${product.price}`}
      content={content}
      footer={footer}
    >
      {children}
    </BasicDrawer>
  );
};

export default ProductDrawer;