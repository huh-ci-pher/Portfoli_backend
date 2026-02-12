import { Section } from "./Section";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Folder } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Library Management System",
    description: "A robust backend system built with Java and Spring Boot for managing book inventory, user memberships, and loan tracking.",
    tags: ["Java", "Spring Boot", "PostgreSQL", "Maven"],
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
    links: { demo: "#", code: "#" }
  },
  {
    title: "E-Wallet Microservice",
    description: "A secure transaction processing microservice featuring JWT authentication, transaction history, and wallet balance management.",
    tags: ["Java", "Spring Boot", "Spring Security", "MySQL"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    links: { demo: "#", code: "#" }
  },
  {
    title: "Student Grade API",
    description: "A RESTful API designed to manage student academic records, featuring comprehensive CRUD operations and automated testing.",
    tags: ["Java", "Hibernate", "JPA", "JUnit"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
    links: { demo: "#", code: "#" }
  }
];

export function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <Section
      id="projects"
      title="Featured Projects"
      subtitle="A selection of recent work demonstrating my technical capabilities in backend development."
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
      >
        {projects.map((project, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="group bg-background rounded-[2rem] overflow-hidden border border-border/50 shadow-xl shadow-black/5 hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-2 hover:glow-sm"
          >
            <div className="relative overflow-hidden aspect-video">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-6">
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  href={project.links.demo}
                  className="w-12 h-12 bg-white text-primary rounded-2xl flex items-center justify-center shadow-xl transition-transform"
                  title="View Demo"
                >
                  <ExternalLink size={24} />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  href={project.links.code}
                  className="w-12 h-12 bg-white text-primary rounded-2xl flex items-center justify-center shadow-xl transition-transform"
                  title="View Code"
                >
                  <Github size={24} />
                </motion.a>
              </div>
            </div>

            <div className="p-8">
              <div className="flex items-center gap-2 mb-4">
                <Folder size={16} className="text-primary" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Project Case Study</span>
              </div>
              <h3 className="text-2xl font-black mb-3 group-hover:text-primary transition-colors duration-300">{project.title}</h3>
              <p className="text-muted-foreground mb-6 line-clamp-2 text-sm font-medium leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="bg-primary/5 hover:bg-primary/10 text-primary border-primary/10 font-bold px-3 py-1 rounded-lg">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
