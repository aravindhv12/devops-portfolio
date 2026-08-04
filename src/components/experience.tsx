"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import Image from "next/image";

const experiences = [
  {
    title: "Software Development Engineer-1 (DevOps)",
    company: "IQVIA",
    logo: "https://static.cdnlogo.com/logos/i/64/iqvia.svg",
    period: "2023 - Present",
    description: "Leading automated CI/CD pipelines, managing AWS cloud infrastructure, and building Generative AI solutions including AI Agents and LLM evaluation frameworks to accelerate software delivery.",
    achievements: [
      "Managed 75+ GitLab repositories, AWS CodeArtifact, and automated Docker image deployments to AWS ECR via Kubernetes",
      "Led production releases, hotfix deployments, and client delivery activities with minimal downtime",
      "Served as Lead Engineer for AWS cost optimization and infrastructure automation using Terraform, Python & Shell Scripting",
      "Developing Generative AI and AI Agents to automate and accelerate software development workflows",
      "Designed and built a Judge Agent for LLM Evaluation, detecting hallucinations and validating AI-generated responses, improving the reliability and quality of enterprise AI agents across the organization"
    ]
  },
  {
    title: "Delivery Intern",
    company: "Nokia Networks and Solutions",
    logo: "https://www.logo.wine/a/logo/Nokia/Nokia-Logo.wine.svg",
    period: "2022 - 2023",
    description: "Managed and deployed Cloud-Native Functions (CNFs) and Virtualized Network Functions (VNFs) for telecom-grade 4G/5G environments, including HLR and HSS setups on Ubuntu VMs.",
    achievements: [
      "Delivered stable and optimized network builds across environments while integrating CI/CD and cloud deployment workflows",
      "Performed packet analysis, traffic inspection, and security validation using Wireshark and Nmap",
      "Drove lifecycle management, build integration, and cross-team collaboration to improve network performance, reliability, and scalability"
    ]
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 bg-muted/30 px-6 md:px-12">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Professional Journey
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My career path as a developer, highlighting the roles and responsibilities 
            I've taken on to grow my technical expertise.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto py-12">
          {/* Vertical central line for desktop */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-primary/20 to-transparent -translate-x-1/2 hidden md:block" />
          
          {/* Timeline items */}
          <div className="space-y-24">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title + exp.company}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className={`relative flex flex-col md:flex-row items-center ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Desktop vertical line connector indicator */}
                <div className="absolute left-8 md:left-1/2 w-12 h-12 rounded-full bg-background border-4 border-primary z-10 -translate-x-1/2 hidden md:flex items-center justify-center overflow-hidden p-1 shadow-lg">
                   <div className="relative w-full h-full">
                     <Image 
                       src={exp.logo} 
                       alt={exp.company} 
                       fill 
                       className="object-contain"
                     />
                   </div>
                </div>
                
                {/* Content card */}
                <div className={`w-full md:w-[45%] pl-16 md:pl-0 ${
                  index % 2 === 0 ? "md:pr-16" : "md:pl-16"
                }`}>
                  <div className="glass group p-8 rounded-[2rem] border border-primary/10 shadow-xl hover:shadow-2xl hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 bg-gradient-to-br from-background/80 to-muted/20">
                    <div className="flex justify-between items-center mb-4">
                      <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest">
                        {exp.period}
                      </span>
                      <div className="md:hidden w-10 h-10 relative">
                        <Image 
                          src={exp.logo} 
                          alt={exp.company} 
                          fill 
                          className="object-contain"
                        />
                      </div>
                      <Briefcase className="hidden md:block h-5 w-5 text-primary/40 group-hover:text-primary transition-colors duration-500" />
                    </div>
                    
                    <h3 className="text-2xl font-black tracking-tight mb-1 group-hover:text-primary transition-colors">
                      {exp.title}
                    </h3>
                    <h4 className="text-lg font-semibold text-muted-foreground mb-6 flex items-center">
                      <span className="w-4 h-[2px] bg-primary/30 mr-3" />
                      {exp.company}
                    </h4>
                    
                    <p className="text-muted-foreground leading-relaxed mb-8 italic">
                      "{exp.description}"
                    </p>
                    
                    <ul className="space-y-4">
                      {exp.achievements.map((ach) => (
                        <li key={ach} className="flex items-start group/item">
                          <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center mr-3 mt-1 shrink-0 group-hover/item:bg-primary transition-colors">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary group-hover/item:bg-background" />
                          </div>
                          <span className="text-sm font-medium leading-normal text-muted-foreground group-hover/item:text-foreground transition-colors">
                            {ach}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                {/* Divider for mobile (dot in line) */}
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary/20 md:hidden" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
