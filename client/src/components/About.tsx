import { Section } from "./Section";
import { CheckCircle2 } from "lucide-react";

export function About() {
  const highlights = [
    "5+ Years of Full Stack Development",
    "Expert in React, Node.js, and TypeScript",
    "Focused on Performance & Accessibility",
    "Strong UI/UX Design Sensibility"
  ];

  return (
    <Section id="about" className="bg-white">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="relative order-2 md:order-1">
          {/* Portrait Unsplash image */}
          {/* Professional portrait of man working */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-[3/4] max-w-sm mx-auto md:mr-auto">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80" 
              alt="Profile" 
              className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <p className="text-white font-medium">Passionate about clean code</p>
            </div>
          </div>
          
          {/* Decorative element */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-2xl -z-10"></div>
          <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-400/10 rounded-full blur-2xl -z-10"></div>
        </div>

        <div className="order-1 md:order-2">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-display">
            About <span className="text-primary">Me</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
            I am a dedicated software engineer with a passion for creating digital solutions that make a difference. 
            With a background in both design and engineering, I bridge the gap between aesthetics and functionality.
          </p>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, 
            or hiking in the great outdoors. I believe in continuous learning and pushing the boundaries of what's possible on the web.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2 className="text-primary h-6 w-6 shrink-0 mt-0.5" />
                <span className="text-foreground font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
