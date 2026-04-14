"use client";

import { motion } from "framer-motion";
import { ExternalLink, GitBranch } from "lucide-react";
import { otherProjects } from "@/entities/project";
import { Badge } from "@/shared/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import { SectionWrapper } from "@/shared/ui/section-wrapper";

export function OtherProjects() {
  return (
    <SectionWrapper id="other-projects" className="bg-slate-50">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold text-slate-900 md:text-4xl">
            Other Projects
          </h2>
          <p className="text-slate-500">그 외에도 다양한 문제를 탐구하고 있습니다.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="group flex h-full flex-col transition-shadow hover:shadow-md">
                {/* Thumbnail */}
                <div className="flex h-36 items-center justify-center overflow-hidden rounded-t-xl bg-gradient-to-br from-slate-100 to-slate-200">
                  <span className="text-4xl">
                    {["💰", "🧩", "🔍", "🌤️"][index] ?? "📦"}
                  </span>
                </div>

                <CardHeader className="pb-2">
                  <CardTitle className="text-base group-hover:text-indigo-600 transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription>{project.summary}</CardDescription>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col justify-between gap-4">
                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {project.techStack.length > 4 && (
                      <Badge variant="outline" className="text-xs">
                        +{project.techStack.length - 4}
                      </Badge>
                    )}
                  </div>

                  {/* Links */}
                  <div className="flex gap-2">
                    {project.liveUrl && (
                      <Button asChild size="sm" variant="ghost" className="h-8 px-2">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </Button>
                    )}
                    {project.githubUrl && (
                      <Button asChild size="sm" variant="ghost" className="h-8 px-2">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <GitBranch className="h-3.5 w-3.5" />
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
