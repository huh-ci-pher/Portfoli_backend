import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Github, Linkedin, Cpu, Server, Database, Code2 } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth"
      });
    }
  };

  const FloatingIcon = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: [-10, 10, -10] }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
        delay
      }}
      className={`absolute ${className} p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-xl hidden lg:flex items-center justify-center text-primary glow-sm`}
    >
      {children}
    </motion.div>
  );

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-vibrant pt-20">

      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[10%] w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] rounded-full bg-accent/10 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-bold mb-8 shadow-sm"
            >
              <span className="flex h-2.5 w-2.5 rounded-full bg-primary animate-ping mr-2.5"></span>
              Aspiring Java Backend Developer
            </motion.div>

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tight mb-8 text-foreground font-display leading-[1.1]">
              Building robust <br />
              <span className="text-gradient">backend</span> systems.
            </h1>

            <p className="text-xl text-muted-foreground mb-10 max-w-lg leading-relaxed font-medium">
              I'm a recent graduate focused on building scalable, efficient, and secure server-side applications using <span className="text-foreground font-bold">Java & Spring Boot</span>.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 mb-12">
              <Button size="lg" onClick={scrollToContact} className="text-lg px-10 h-14 shadow-2xl shadow-primary/30 hover:shadow-primary/50 transition-all hover:-translate-y-1 font-bold rounded-xl">
                Let's Talk <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-10 h-14 bg-background/50 backdrop-blur-sm border-2 border-primary/20 hover:border-primary/40 transition-all hover:-translate-y-1 font-bold rounded-xl">
                Resume <Download className="ml-2 h-5 w-5" />
              </Button>
            </div>

            <div className="flex items-center gap-8 text-muted-foreground grayscale hover:grayscale-0 transition-all">
              <a href="#" className="hover:text-primary transition-all transform hover:scale-125">
                <Github size={28} />
              </a>
              <a href="#" className="hover:text-primary transition-all transform hover:scale-125">
                <Linkedin size={28} />
              </a>
              <div className="h-6 w-px bg-border mx-2" />
              <div className="flex items-center gap-2 text-sm font-bold text-muted-foreground/60">
                SCROLL TO EXPLORE
              </div>
            </div>
          </motion.div>

          {/* Hero Visuals */}
          <div className="relative h-full w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative aspect-square max-w-[550px] mx-auto z-10"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-accent/30 rounded-[3rem] rotate-12 blur-3xl" />
              <div className="relative h-full w-full rounded-[3.5rem] overflow-hidden border border-white/20 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)] bg-muted/20 backdrop-blur-sm">
                <img
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80"
                  alt="Developer Workspace"
                  className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
                />

                {/* Floating Micro-UI */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.6 }}
                  className="absolute bottom-10 left-10 bg-background/95 backdrop-blur-xl p-5 rounded-2xl shadow-2xl border border-white/10 max-w-[220px] glow-sm"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-4 h-4 rounded-full bg-green-500 animate-pulse ring-4 ring-green-500/20"></div>
                    <span className="text-sm font-black text-foreground uppercase tracking-widest">Server Up</span>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 bg-muted rounded-full w-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "95%" }}
                        transition={{ duration: 1, delay: 1.5 }}
                        className="h-full bg-primary"
                      />
                    </div>
                    <div className="text-[10px] font-bold text-muted-foreground">JAVA BACKEND ACTIVE</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Floating Tech Icons */}
            <FloatingIcon delay={0} className="top-[10%] -left-4 text-orange-500">
              <Cpu size={32} strokeWidth={2.5} />
            </FloatingIcon>
            <FloatingIcon delay={1} className="top-[45%] -right-8 text-blue-500">
              <Server size={32} strokeWidth={2.5} />
            </FloatingIcon>
            <FloatingIcon delay={2} className="bottom-[15%] left-[20%] text-emerald-500">
              <Database size={32} strokeWidth={2.5} />
            </FloatingIcon>
            <FloatingIcon delay={0.5} className="top-[15%] right-[15%] text-primary">
              <Code2 size={24} strokeWidth={2.5} />
            </FloatingIcon>
          </div>
        </div>
      </div>
    </div>
  );
}
