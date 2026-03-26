import { Mail, Code, Briefcase } from "lucide-react";

export function Footer() {
  return (
    <footer className="pt-24 pb-12 border-t border-muted bg-muted/10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-24 items-start">
          <div className="space-y-6 max-w-sm text-center md:text-left">
            <h3 className="text-2xl font-black tracking-tight bg-gradient-to-r from-primary to-muted-foreground bg-clip-text text-transparent underline decoration-primary/20 underline-offset-8">
              Aravindhan Venkatraman
            </h3>
            <p className="text-base text-muted-foreground leading-relaxed">
              Passionate DevOps Engineer specializing in automating infrastructure 
              and driving operational excellence in cloud ecosystems.
            </p>
          </div>

          <div className="flex flex-col space-y-6 text-center md:text-left md:pl-12 border-l-0 md:border-l border-muted-foreground/10">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-primary/60">
              Contact & Socials
            </h4>
            <div className="flex flex-col space-y-4">
              <a href="mailto:aravindvenk01@gmail.com" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center justify-center md:justify-start">
                <Mail className="h-4 w-4 mr-3" />
                aravindvenk01@gmail.com
              </a>
              <div className="flex space-x-6 justify-center md:justify-start mt-2">
                <a href="https://github.com/aravindhv12" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-muted rounded-xl hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110 shadow-sm">
                  <Code className="h-5 w-5" />
                </a>
                <a href="https://www.linkedin.com/in/aravind-venkat-36a6a6183/" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-muted rounded-xl hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110 shadow-sm">
                  <Briefcase className="h-5 w-5" />
                </a>
                <a href="mailto:aravindvenk01@gmail.com" className="p-2.5 bg-muted rounded-xl hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110 shadow-sm">
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col space-y-6 text-center md:text-left border-l-0 md:border-l border-muted-foreground/10 md:pl-12">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-primary/60">
              Legal
            </h4>
            <p className="text-sm font-medium text-muted-foreground leading-loose">
               © {new Date().getFullYear()} Aravindhan Venkatraman. <br />
               All rights reserved. <br />
               Crafted with Excellence.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
