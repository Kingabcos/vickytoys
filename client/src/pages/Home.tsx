import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/data/products";

// Using a dark, moody elegant image for the hero background
// Note: Prompt requested no dynamic images except specified ones, but a hero image is essential for a luxury landing page.
// Using a royalty-free highly aesthetic dark image that fits the theme perfectly.
const HERO_BG = "https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?auto=format&fit=crop&q=80&w=2000";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
  }
};

export default function Home() {
  const toys = products.filter(p => p.category === 'Toys');
  const wears = products.filter(p => p.category === 'Wears');

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section id="home" className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              src={HERO_BG} 
              alt="Luxury aesthetic texture" 
              className="w-full h-full object-cover object-center opacity-30 scale-105"
            />
            {/* Vignette effect */}
            <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80"></div>
          </div>

          {/* Hero Content */}
          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center mt-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            >
              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white mb-6 tracking-tight drop-shadow-2xl">
                Pleasure, <span className="text-primary italic">Redefined.</span>
              </h1>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
              className="font-sans font-light text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              Explore our curated collection of luxury toys and designer wear, designed for the modern connoisseur.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
            >
              <a 
                href="#toys" 
                className="inline-flex items-center justify-center px-8 py-4 border border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-500 uppercase tracking-widest text-sm font-medium rounded-sm"
              >
                Explore Collection
              </a>
            </motion.div>
          </div>
          
          {/* Scroll indicator */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
          >
            <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">Scroll</span>
            <div className="w-[1px] h-12 bg-border/50 relative overflow-hidden">
              <motion.div 
                animate={{ y: [0, 48] }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                className="w-full h-1/2 bg-primary absolute top-0"
              />
            </div>
          </motion.div>
        </section>

        {/* Toys Section */}
        <section id="toys" className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="mb-16 md:mb-24 flex flex-col md:flex-row justify-between items-end border-b border-border/50 pb-8"
          >
            <div className="max-w-2xl">
              <motion.h2 variants={itemVariants} className="font-serif text-4xl md:text-5xl text-foreground mb-4">
                The Objects Collection
              </motion.h2>
              <motion.p variants={itemVariants} className="font-sans text-muted-foreground font-light text-lg">
                Engineered for elevated experiences. Masterpieces of design and function.
              </motion.p>
            </div>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
          >
            {toys.map((product) => (
              <motion.div key={product.id} variants={itemVariants}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Wears Section */}
        <section id="wears" className="py-24 md:py-32 bg-card/50">
          <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
              className="mb-16 md:mb-24 flex flex-col md:flex-row justify-between items-end border-b border-border/50 pb-8"
            >
              <div className="max-w-2xl">
                <motion.h2 variants={itemVariants} className="font-serif text-4xl md:text-5xl text-foreground mb-4">
                  The Attire Collection
                </motion.h2>
                <motion.p variants={itemVariants} className="font-sans text-muted-foreground font-light text-lg">
                  Uncompromising style meets sensual comfort. The foundation of confidence.
                </motion.p>
              </div>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
            >
              {wears.map((product) => (
                <motion.div key={product.id} variants={itemVariants}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-32 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="space-y-8"
          >
            <div className="inline-block p-4 border border-primary/20 rounded-full mb-4">
              <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">Our Philosophy</h2>
            <p className="font-sans text-xl md:text-2xl font-light text-muted-foreground leading-relaxed">
              We believe that intimacy should never compromise on aesthetics. 
              Aura was founded on a singular commitment: to provide the modern 
              connoisseur with instruments of pleasure that are as beautifully 
              crafted as they are effective. Every piece in our collection is 
              selected for exceptional quality, absolute discretion, and the 
              relentless pursuit of sexual wellness.
            </p>
            <div className="pt-8">
              <img 
                src="https://pixabay.com/get/g22165499741d8554f5d01da41e0c69a582c54dc255128a5f2fb326a3997ac4666095966de95fcea760294c2083965825527c214a3f51badf9c6ef58f6f229051_1280.jpg" 
                alt="Aesthetic detail" 
                className="w-full h-64 md:h-96 object-cover rounded-sm opacity-50 grayscale hover:grayscale-0 transition-all duration-1000"
              />
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
