import { Section } from "./Section";
import { motion } from "framer-motion";

const skills = [
  {
    category: "Backend Core",
    items: ["Java (J2SE/J2EE)", "Spring Boot", "Hibernate/JPA", "Spring Security", "RESTful APIs", "Microservices"]
  },
  {
    category: "Databases & Tools",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Maven", "Gradle", "JUnit", "Log4j"]
  },
  {
    category: "DevOps & Cloud",
    items: ["Git", "GitHub", "Docker", "Postman", "AWS (Basics)", "Swagger/OpenAPI"]
  }
];

export function Skills() {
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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <Section
      id="skills"
      title="Technical Skills"
      subtitle="The technologies and tools I use to build high-performance systems."
      className="bg-slate-50/50 bg-vibrant"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-3 gap-8"
      >
        {skills.map((skillGroup) => (
          <motion.div
            key={skillGroup.category}
            variants={itemVariants}
            className="group bg-background rounded-2xl p-8 shadow-xl shadow-black/5 border border-border hover:border-primary/30 transition-all duration-300 hover:glow-sm"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-1.5 h-6 bg-primary rounded-full group-hover:h-8 transition-all duration-300" />
              <h3 className="text-xl font-black text-foreground">{skillGroup.category}</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {skillGroup.items.map((skill, i) => (
                <motion.span
                  key={i}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="px-4 py-2 bg-slate-100/50 backdrop-blur-sm text-slate-700 rounded-xl text-sm font-bold border border-transparent hover:border-primary/20 hover:bg-primary/5 hover:text-primary transition-all cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
