"use client";

import { motion } from "framer-motion";
import { Mail, GitBranch, BookOpen, ArrowUpRight } from "lucide-react";

const links = [
  {
    icon: Mail,
    label: "이메일",
    value: "your.email@gmail.com",
    href: "mailto:your.email@gmail.com",
  },
  {
    icon: GitBranch,
    label: "GitHub",
    value: "github.com/your-handle",
    href: "https://github.com/your-handle",
  },
  {
    icon: BookOpen,
    label: "블로그",
    value: "your-blog.tistory.com",
    href: "https://your-blog.tistory.com",
  },
];

export function Contact() {
  return (
    <footer id="contact" className="bg-slate-900 px-4 py-20 md:px-8 lg:px-16">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="mb-3 text-3xl font-bold text-white md:text-4xl">
            Contact
          </h2>
          <p className="mb-12 text-slate-400">
            새로운 기회와 협업에 항상 열려 있습니다. 편하게 연락주세요.
          </p>

          <div className="mb-16 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            {links.map((link, index) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="group flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-800 px-6 py-4 text-slate-300 transition-all hover:border-indigo-500 hover:bg-slate-700 hover:text-white"
                >
                  <Icon className="h-5 w-5 text-indigo-400 group-hover:text-indigo-300" />
                  <div className="text-left">
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500 group-hover:text-slate-400">
                      {link.label}
                    </p>
                    <p className="text-sm font-medium">{link.value}</p>
                  </div>
                  <ArrowUpRight className="ml-auto h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
                </motion.a>
              );
            })}
          </div>

          <div className="border-t border-slate-800 pt-8">
            <p className="text-sm text-slate-600">
              © 2024 000. Built with Next.js & Tailwind CSS.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
