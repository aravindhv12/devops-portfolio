"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const education = [
  {
    institution: "Vellore Institute of Technology",
    degree: "Masters in Software Engineering (Integrated)",
    period: "2018 - 2022",
    details: "Focus on Software Architecture, Cloud Computing, and Systems Design. Graduated with 8.8 CGPA."
  },
  {
    institution: "SGHV",
    degree: "Higher Secondary Education",
    period: "2016 - 2018",
    details: "Mathematics and Computer Science stream. Graduated with 9.5 CGPA."
  }
];

export function Education() {
  return (
    <section id="education" className="py-24 px-6 md:px-12">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Education
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My academic foundation that shaped my technical skills and professional outlook.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {education.map((edu, index) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="glass p-8 rounded-2xl border flex items-start space-x-6 hover:shadow-lg transition-all"
            >
              <div className="p-3 bg-primary/10 rounded-full text-primary shrink-0">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div className="space-y-2">
                <span className="text-sm font-bold text-primary/70">{edu.period}</span>
                <h3 className="text-xl font-bold">{edu.institution}</h3>
                <h4 className="text-md font-medium text-muted-foreground">{edu.degree}</h4>
                <p className="text-sm text-muted-foreground pt-2">{edu.details}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
