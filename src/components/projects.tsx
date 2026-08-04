"use client";

import { motion } from "framer-motion";
import { Code, ExternalLink } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "Judge Agent for LLM Evaluation",
    description: "Designed and built an AI Judge Agent that detects hallucinations and validates AI-generated responses, improving the reliability and quality of enterprise AI agents across the organization.",
    tech: ["Gen AI", "LLM", "Python", "AI Agents"],
    github: "https://github.com/aravindhv12",
    live: "#",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?auto=format&fit=crop&q=80&w=2070"
  },
  {
    title: "AWS Cost Optimization Engine",
    description: "Architected a system to track and analyze monthly revenue and resource usage, significantly reducing operational overhead and improving system efficiency.",
    tech: ["AWS", "Python", "CloudWatch", "Lambda"],
    github: "https://github.com/aravindhv12",
    live: "#",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2070"
  },
  {
    title: "Automated CI/CD Framework",
    description: "Designed a robust deployment pipeline for 75+ GitLab repositories, integrating automated Docker image builds and Kubernetes deployments.",
    tech: ["GitLab CI", "Docker", "Kubernetes", "Shell"],
    github: "https://github.com/aravindhv12",
    live: "#",
    image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Telecom 5G Infrastructure",
    description: "Managed and deployed Cloud-Native Functions (CNFs) for telecom-grade environments, focusing on network performance and scalability.",
    tech: ["Ubuntu VM", "4G/5G", "Networking", "Security"],
    github: "https://github.com/aravindhv12",
    live: "#",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6 md:px-12">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A selection of my most challenging and impactful work, showcasing my
            expertise in building robust and scalable systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{
                y: -10,
                rotateX: index % 2 === 0 ? 2 : -2,
                rotateY: index % 2 === 0 ? -2 : 2,
                transition: { duration: 0.3 }
              }}
              className="group relative overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-sm hover:shadow-2xl transition-all duration-300 perspective-1000"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                  <a href={project.github} className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                    <Code className="h-6 w-6 text-white" />
                  </a>
                  <a href={project.live} className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                    <ExternalLink className="h-6 w-6 text-white" />
                  </a>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold tracking-tight mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-secondary text-secondary-foreground text-xs rounded-full font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
