import { Section } from "./Section";
import { motion } from "framer-motion";

const skills = [
  {
    category: "Frontend",
    items: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Framer Motion", "Redux", "HTML5/CSS3"]
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "PostgreSQL", "GraphQL", "Python", "Redis", "Drizzle ORM"]
  },
  {
    category: "Tools & DevOps",
    items: ["Git", "Docker", "AWS", "CI/CD", "Jest", "Figma", "Vercel"]
  }
];

export function Skills() {
  return (
    <Section 
      id="skills" 
      title="Technical Skills" 
      subtitle="The technologies and tools I use to bring ideas to life."
      className="bg-slate-50/50"
    >
      <div className="grid md:grid-cols-3 gap-8">
        {skills.map((skillGroup, groupIndex) => (
          <motion.div 
            key={skillGroup.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
            className="bg-background rounded-2xl p-8 shadow-lg shadow-black/5 border border-border hover:border-primary/30 transition-colors"
          >
            <h3 className="text-xl font-bold mb-6 text-primary">{skillGroup.category}</h3>
            <div className="flex flex-wrap gap-3">
              {skillGroup.items.map((skill, i) => (
                <span 
                  key={i} 
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-semibold hover:bg-primary hover:text-white transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
