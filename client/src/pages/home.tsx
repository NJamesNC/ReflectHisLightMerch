import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation - Minimal */}
      <nav className="fixed top-0 w-full z-50 mix-blend-difference px-6 py-6 md:px-12 flex justify-between items-center">
        <div className="w-12 h-12 md:w-16 md:h-16">
          <img src="/assets/logo-full.jpg" alt="Reflect His Light" className="w-full h-full object-contain" />
        </div>
        <a 
          href="https://www.etsy.com/shop/ReflectHisLightMerch" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-white font-heading text-sm uppercase tracking-widest hover:underline decoration-1 underline-offset-4"
        >
          Shop Etsy
        </a>
      </nav>

      {/* Hero Section */}
      <header className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/hero-bg.png" 
            alt="Abstract light texture" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/40" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container px-4 text-center space-y-8 animate-in fade-in zoom-in duration-1000 flex flex-col items-center">
          <div className="w-full max-w-2xl mx-auto">
            <img 
              src="/assets/logo-full.jpg" 
              alt="Reflect His Light" 
              className="w-full h-auto object-contain drop-shadow-2xl"
            />
          </div>

          {/* Newsletter Signup */}
          <form
            action="https://formsubmit.co/ReflectHisLightMerch@gmail.com"
            method="POST"
            className="w-full max-w-md mx-auto"
          >
            <div className="flex flex-col sm:flex-row gap-3 items-center justify-center pt-2">
              <Input
                data-testid="input-newsletter-email"
                type="email"
                name="email"
                placeholder="Enter your email"
                required
                className="bg-black/40 border-white/20 text-white placeholder:text-white/50 h-12 text-base rounded-none focus-visible:ring-white/30"
              />
              <Button
                data-testid="button-newsletter-subscribe"
                type="submit"
                size="lg"
                className="w-full sm:w-auto h-12 px-8 font-heading uppercase tracking-widest bg-white text-black hover:bg-neutral-200 rounded-none shrink-0"
              >
                Subscribe
              </Button>
            </div>

            <div className="pt-3 pb-4 flex items-center justify-center">
              <a
                data-testid="link-instagram-claim-code"
                href="https://www.instagram.com/ReflectHisLightMerch/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm font-sans text-white/70 hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white/60 transition-colors"
              >
                Or claim your code on Instagram 📸
              </a>
            </div>
          </form>

          <p className="text-lg md:text-xl text-muted-foreground font-sans max-w-lg mx-auto tracking-wide pt-4">
            Faith-based Streetwear, Decor, & Resources.
          </p>
          <div className="pt-4">
            <Button 
              asChild 
              size="lg" 
              className="bg-white text-black hover:bg-neutral-200 rounded-none px-8 py-6 font-heading uppercase tracking-widest text-lg"
            >
              <a href="https://www.etsy.com/shop/ReflectHisLightMerch" target="_blank" rel="noopener noreferrer">
                Shop The Collection
              </a>
            </Button>
          </div>
        </div>
      </header>

      {/* Category Grid */}
      <section className="flex-1 w-full bg-background py-20 px-4 md:px-12">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Category 1 */}
          <CategoryCard 
            image="/assets/streetwear.png"
            title="Christian Streetwear"
            description="Bold designs for everyday witness"
            link="https://www.etsy.com/shop/ReflectHisLightMerch"
          />

          {/* Category 2 */}
          <CategoryCard 
            image="/assets/wall-art.png"
            title="Wall Art"
            description="Artisan woodwork for your home"
            link="https://www.etsy.com/shop/ReflectHisLightMerch"
          />

          {/* Category 3 */}
          <CategoryCard 
            image="/assets/journals.jpg"
            title="Faith Journals"
            description="Tools for your daily walk"
            link="https://www.etsy.com/shop/ReflectHisLightMerch"
          />

        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-12 border-t border-white/10 mt-auto">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground font-sans text-sm tracking-widest uppercase">
            © 2025 Reflect His Light Merch
          </p>
        </div>
      </footer>
    </div>
  );
}

function CategoryCard({ image, title, description, link }: { image: string, title: string, description: string, link: string }) {
  return (
    <a href={link} className="group block space-y-4">
      <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-90 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
      </div>
      
      <div className="space-y-2">
        <h3 className="text-2xl font-heading font-medium uppercase text-white group-hover:text-white/80 transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground font-sans text-sm">
          {description}
        </p>
        <div className="pt-2 flex items-center text-white text-xs uppercase tracking-widest font-heading group-hover:translate-x-2 transition-transform duration-300">
          View Products <ArrowRight className="ml-2 w-4 h-4" />
        </div>
      </div>
    </a>
  );
}
