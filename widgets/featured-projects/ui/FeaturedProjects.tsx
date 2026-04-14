"use client";

import { motion } from "framer-motion";
import { ExternalLink, GitBranch, Wrench } from "lucide-react";
import { featuredProjects } from "@/entities/project";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { SectionWrapper } from "@/shared/ui/section-wrapper";

export function FeaturedProjects() {
  return (
    <SectionWrapper id="featured-projects">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold text-slate-900 md:text-4xl">
            Featured Projects
          </h2>
          <p className="text-slate-500">문제를 정의하고, 해결책을 설계하고, 직접 구현했습니다.</p>
        </div>

        <div className="flex flex-col gap-20">
          {featuredProjects.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col items-center gap-8 md:flex-row ${
                  !isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Project Image / Mockup */}
                <div className="w-full md:w-1/2">
                  <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-100 to-slate-200 shadow-lg">
                    <div className="flex aspect-video items-center justify-center">
                      <div className="text-center">
                        <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-md text-2xl">
                          {index === 0 ? "📋" : "🤖"}
                        </div>
                        <p className="text-sm font-medium text-slate-500">
                          {project.title}
                        </p>
                      </div>
                    </div>
                    {/* Decorative overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                  </div>
                </div>

                {/* Project Info */}
                <div className="w-full md:w-1/2">
                  <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-indigo-500">
                    0{index + 1}
                  </p>
                  <h3 className="mb-3 text-2xl font-bold text-slate-900 md:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mb-5 text-slate-500 leading-relaxed">{project.description}</p>

                  {/* Troubleshooting */}
                  <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
                    <div className="mb-2 flex items-center gap-2">
                      <Wrench className="h-4 w-4 text-amber-600" />
                      <span className="text-sm font-semibold text-amber-700">
                        트러블슈팅
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-amber-800">
                      {project.troubleshooting}
                    </p>
                  </div>

                  {/* Tech Stack */}
                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3">
                    {project.liveUrl && (
                      <Button asChild size="sm">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="gap-2"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          서비스 보러가기
                        </a>
                      </Button>
                    )}
                    {project.githubUrl && (
                      <Button asChild size="sm" variant="outline">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="gap-2"
                        >
                          <GitBranch className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
