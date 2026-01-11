import { Section } from "./Section";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "E-Commerce Dashboard",
    description: "A comprehensive analytics dashboard for online retailers featuring real-time data visualization and inventory management.",
    tags: ["React", "TypeScript", "Recharts", "Tailwind"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    links: { demo: "#", code: "#" }
  },
  {
    title: "Task Management App",
    description: "Collaborative project management tool with drag-and-drop interfaces, team chat, and file sharing capabilities.",
    tags: ["Next.js", "PostgreSQL", "Socket.io", "Prisma"],
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
    links: { demo: "#", code: "#" }
  },
  {
    title: "AI Content Generator",
    description: "SaaS platform leveraging OpenAI to help marketers generate blog posts and social media content in seconds.",
    tags: ["React", "OpenAI API", "Stripe", "Node.js"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
    links: { demo: "#", code: "#" }
  }
];

export function Projects() {
  return (
    <Section 
      id="projects" 
      title="Featured Projects" 
      subtitle="A selection of recent work demonstrating my technical capabilities."
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group bg-card rounded-2xl overflow-hidden border border-border/50 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="relative overflow-hidden aspect-video">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                <a 
                  href={project.links.demo}
                  className="p-3 bg-white text-black rounded-full hover:scale-110 transition-transform"
                  title="View Demo"
                >
                  <ExternalLink size={20} />
                </a>
                <a 
                  href={project.links.code}
                  className="p-3 bg-white text-black rounded-full hover:scale-110 transition-transform"
                  title="View Code"
                >
                  <Github size={20} />
                </a>
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
              <p className="text-muted-foreground mb-4 line-clamp-2 text-sm">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
