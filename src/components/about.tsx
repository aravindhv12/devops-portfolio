"use client";

import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-12">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
              About Me
            </h2>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                I am a proactive and results-driven DevOps Engineer with over 3 years of experience
                in designing, automating, and optimizing cloud-native infrastructures and CI/CD pipelines.
              </p>
              <p>
                My expertise lies in managing large-scale deployments, with a proven track record
                of handling 75+ GitLab repositories and administering complex AWS services.
                I specialize in developing scalable, secure, and cost-efficient architectures
                using Terraform and Python.
              </p>
              <p>
                I am passionate about driving innovation and operational excellence,
                leveraging automation to streamline development workflows and enhance
                delivery efficiency in fast-paced cloud ecosystems.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/10 to-muted flex items-center justify-center border border-primary/20 overflow-hidden group">
              <div className="absolute inset-0 transition-transform group-hover:scale-110 duration-700">
                <img
                  src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=2070"
                  alt="3+ Years Experience"
                  className="w-full h-full object-cover opacity-50"
                />
              </div>
              <div className="relative text-center p-8 z-10 bg-background/40 backdrop-blur-[2px] rounded-3xl border border-white/20">
                <h3 className="text-xl font-black mb-2 text-foreground tracking-tight uppercase">Professional Journey</h3>
                <p className="text-6xl font-black text-primary drop-shadow-[0_4px_4px_rgba(0,0,0,0.2)]">3+</p>
                <p className="text-xs font-black uppercase tracking-[0.3em] mt-3 bg-primary text-primary-foreground px-4 py-1.5 rounded-full shadow-lg">Years Experience</p>
              </div>
              <div className="absolute top-4 right-4 h-24 w-24 rounded-full bg-primary/30 blur-3xl group-hover:bg-primary/50 transition-colors animate-pulse" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
