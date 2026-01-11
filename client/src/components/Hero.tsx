import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Github, Linkedin, Twitter } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-primary/5 pt-16">
      
      {/* Abstract Background Shapes */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -right-[10%] w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl animate-pulse" />
        <div className="absolute top-[20%] -left-[10%] w-[400px] h-[400px] rounded-full bg-blue-400/5 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium mb-6">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
              Aspiring Java Backend Developer
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-foreground font-display">
              Building robust <span className="text-gradient">backend</span> systems with Java.
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
              I'm a recent graduate and Java Backend Developer focused on building scalable, efficient, and secure server-side applications using Spring Boot and microservices.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button size="lg" onClick={scrollToContact} className="text-base px-8 h-12 shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all hover:-translate-y-1">
                Let's Talk <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="text-base px-8 h-12 bg-background/50 hover:bg-background transition-all hover:-translate-y-1">
                Resume <Download className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center gap-6 text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors transform hover:scale-110">
                <Github size={24} />
              </a>
              <a href="#" className="hover:text-primary transition-colors transform hover:scale-110">
                <Linkedin size={24} />
              </a>
              <a href="#" className="hover:text-primary transition-colors transform hover:scale-110">
                <Twitter size={24} />
              </a>
            </div>
          </motion.div>

          {/* Hero Image / Visual */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative w-full aspect-square max-w-[500px] mx-auto">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-blue-400 rounded-[2rem] rotate-6 opacity-20 blur-lg"></div>
              {/* Unsplash image for tech/abstract vibe */}
              {/* workspace setup with laptop and coffee */}
              <div className="relative h-full w-full rounded-[2rem] overflow-hidden border border-white/20 shadow-2xl bg-muted/20">
                 <img 
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80" 
                  alt="Developer Workspace" 
                  className="object-cover w-full h-full"
                />
                
                {/* Floating Cards */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="absolute bottom-8 left-8 bg-background/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-border/50 max-w-[200px]"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-sm font-bold text-foreground">Clean Code</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full w-full overflow-hidden">
                    <div className="h-full bg-primary w-[90%]"></div>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 }}
                  className="absolute top-12 right-[-20px] bg-background/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-border/50"
                >
                  <div className="text-2xl font-bold text-primary font-display">2025</div>
                  <div className="text-xs text-muted-foreground font-medium">Graduate</div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
