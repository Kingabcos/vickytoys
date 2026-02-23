import { useState } from "react";
import { Product } from "@/data/products";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ShoppingBag, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { toast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    toast({
      title: "Added to Bag",
      description: `${product.name} has been added to your discreet package.`,
      className: "bg-card border-primary/20 text-foreground font-sans",
    });
  };

  return (
    <>
      <div 
        className="group cursor-pointer relative flex flex-col bg-background"
        onClick={() => setIsModalOpen(true)}
      >
        {/* Image Container with Zoom */}
        <div className="relative aspect-[3/4] overflow-hidden bg-card rounded-sm mb-4">
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-full object-cover object-center transition-transform duration-1000 group-hover:scale-105 opacity-80 group-hover:opacity-100"
            loading="lazy"
          />
          
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Hover Action Button */}
          <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out flex justify-center">
             <Button 
               onClick={handleAddToCart}
               className="w-full bg-primary/90 text-primary-foreground hover:bg-primary rounded-none shadow-lg tracking-widest uppercase text-xs h-12"
             >
               Add to Cart
             </Button>
          </div>
        </div>

        {/* Product Details (Below Image) */}
        <div className="text-center space-y-1">
          <h3 className="font-serif text-lg text-foreground group-hover:text-primary transition-colors duration-300">
            {product.name}
          </h3>
          <p className="font-sans text-sm text-muted-foreground font-light tracking-wide">
            ${product.price.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Product Detail Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-card border-border gap-0 rounded-sm sm:rounded-md">
          <div className="grid grid-cols-1 md:grid-cols-2">
            
            {/* Modal Image */}
            <div className="relative aspect-square md:aspect-auto md:h-full bg-black">
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="w-full h-full object-cover opacity-90"
              />
            </div>
            
            {/* Modal Content */}
            <div className="p-8 md:p-12 flex flex-col justify-center relative">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors p-2"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="mb-4 inline-block">
                <span className="text-xs uppercase tracking-widest text-primary font-medium">
                  {product.category}
                </span>
              </div>
              
              <DialogTitle className="font-serif text-3xl md:text-4xl text-foreground mb-2">
                {product.name}
              </DialogTitle>
              
              <p className="font-sans text-xl text-muted-foreground mb-8 border-b border-border/50 pb-8">
                ${product.price.toFixed(2)}
              </p>
              
              <DialogDescription className="font-sans font-light leading-relaxed text-foreground/80 mb-10 text-sm md:text-base">
                {product.description}
              </DialogDescription>
              
              <div className="mt-auto space-y-4">
                <Button 
                  onClick={handleAddToCart}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-14 text-sm tracking-widest uppercase rounded-sm flex items-center justify-center space-x-2 shadow-lg shadow-primary/20"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart</span>
                </Button>
                <p className="text-center text-xs text-muted-foreground font-light flex items-center justify-center gap-2">
                   Complimentary discreet shipping on all orders
                </p>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
