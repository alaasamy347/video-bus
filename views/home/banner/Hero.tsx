import { Button } from "@/components/ui/button";

export const Hero = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-gray-100">
      <div className="container mx-auto px-4 pt-20">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6 animate-fade-up">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Taste The
              <span className="text-primary block">Texas Tradition</span>
            </h1>
            <p className="text-xl text-gray-600">
              Crispy, juicy, and perfectly seasoned chicken made with our secret
              Texas recipe.
            </p>
            <div className="flex gap-4">
              <Button className="bg-primary text-white hover:bg-primary/90">
                Order Now
              </Button>
              <Button className="border-primary text-primary hover:bg-primary/10 bg-transparent">
                Our Menu
              </Button>
            </div>
          </div>
          <div className="relative h-[400px] md:h-[600px] animate-fade-in">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-3xl transform rotate-3"></div>
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58')] bg-cover bg-center rounded-3xl transform -rotate-3 hover:rotate-0 transition-transform duration-500"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
