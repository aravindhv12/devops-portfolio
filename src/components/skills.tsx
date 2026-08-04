"use client";

import { motion } from "framer-motion";
import {
  Database,
  Code2,
  Layout,
  Server,
  Terminal,
  Settings,
  Zap,
  Monitor
} from "lucide-react";

const skills = [
  { name: "Python", icon: Code2, category: "Languages" },
  { name: "Terraform", icon: Settings, category: "Infrastructure" },
  { name: "AWS", icon: Server, category: "Cloud" },
  { name: "Kubernetes", icon: Zap, category: "DevOps" },
  { name: "Docker", icon: Settings, category: "DevOps" },
  { name: "CI/CD", icon: Settings, category: "Automation" },
  { name: "Gen AI / Agents", icon: Zap, category: "AI" },
  { name: "MCP", icon: Monitor, category: "AI" },
  { name: "Snowflake", icon: Database, category: "Data" },
  { name: "MySQL", icon: Database, category: "Data" },
  { name: "GitLab", icon: Terminal, category: "Tools" },
  { name: "Linux", icon: Terminal, category: "OS" },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-muted/30 px-6 md:px-12">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Technical Expertise
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive set of tools and technologies I use to build scalable,
            high-performance systems.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6"
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={item}
              className="glass p-6 rounded-2xl flex flex-col items-center justify-center transition-all hover:scale-105 hover:bg-primary/5 group"
            >
              <skill.icon className="h-10 w-10 mb-4 text-primary transition-colors group-hover:text-primary/70" />
              <h3 className="text-lg font-semibold tracking-tight">{skill.name}</h3>
              <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">
                {skill.category}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
