"use client";

import React, { useState } from "react";
import { ChevronRight } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "./ScrollReveal";

export interface ExperienceItem {
  id: number;
  company: string;
  role: string;
  location: string;
  start_date: string;
  end_date: string;
  is_current: number;
  description: string;
  skills: string; // JSON string array
}

interface ExperienceSectionProps {
  experiences: ExperienceItem[];
  sectionNumber?: string;
}

function ExperienceTechList({ skills }: { skills: string[] }) {
  return (
    <ul className="flex-1 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-slate-400 list-none m-0 p-0">
      {skills.map((skill, idx) => (
        <li key={idx} className="inline-flex items-center gap-2">
          <span className="hover:text-emerald-300 transition-colors">
            {skill}
          </span>
          {idx < skills.length - 1 && (
            <span className="text-emerald-500/40 select-none" aria-hidden="true">
              /
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function ExperienceSection({
  experiences,
  sectionNumber = "02",
}: ExperienceSectionProps) {
  const [expandedIds, setExpandedIds] = useState<Record<number, boolean>>({});

  const toggleExpand = (id: number) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section id="experiencia" className="scroll-mt-20 pt-16 sm:pt-20 pb-28 border-t border-white/5 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Editorial Section Header */}
        <ScrollReveal yOffset={20}>
          <div className="flex flex-col items-start mb-12 sm:mb-14">
            <h2 className="text-sm sm:text-base font-mono font-medium tracking-wider text-emerald-400 uppercase flex items-center gap-2.5">
              <span className="w-6 sm:w-8 h-px bg-emerald-400/70" aria-hidden="true" />
              <span>{sectionNumber} / Carrera y Experiencia</span>
            </h2>
          </div>
        </ScrollReveal>

        {/* Open Editorial Timeline / Dossier */}
        <StaggerContainer
          staggerDelay={0.08}
          className="space-y-8 sm:space-y-10"
        >
          {experiences.map((exp) => {
            const isExpanded = !!expandedIds[exp.id];
            let parsedSkills: string[] = [];
            try {
              parsedSkills = JSON.parse(exp.skills || "[]");
            } catch {
              parsedSkills = exp.skills ? exp.skills.split(",").map((s) => s.trim()) : [];
            }

            return (
              <StaggerItem key={exp.id} yOffset={20}>
                <article className="p-6 sm:p-8 rounded-2xl bg-white/[0.04] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
                  {/* Left Column: Metadata (Period, Company, Location) */}
                  <div className="lg:col-span-4 space-y-2 font-mono">
                    <span className="inline-block text-xs text-emerald-400 font-semibold tracking-wide">
                      {exp.start_date} — {exp.is_current ? "Presente" : exp.end_date}
                    </span>
                    <p className="text-lg font-bold text-white tracking-tight">
                      {exp.company}
                    </p>
                    {exp.location && (
                      <p className="text-xs text-slate-500">
                        {exp.location}
                      </p>
                    )}
                  </div>

                  {/* Right Column: Role, Expandable Narrative & Technologies */}
                  <div className="lg:col-span-8 space-y-3">
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => toggleExpand(exp.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          toggleExpand(exp.id);
                        }
                      }}
                      aria-expanded={isExpanded}
                      aria-controls={`exp-desc-${exp.id}`}
                      aria-label={isExpanded ? `Ocultar descripción de ${exp.role}` : `Mostrar descripción de ${exp.role}`}
                      className="group/role inline-flex items-center gap-2 cursor-pointer focus:outline-none select-none max-w-full"
                    >
                      <h3
                        className="text-xl sm:text-2xl font-bold text-white tracking-tight transition-colors duration-300 group-hover/role:text-slate-400 min-w-0"
                      >
                        {exp.role}
                      </h3>

                      <span
                        className="p-1 text-slate-400 hover:text-white transition-colors duration-200 inline-flex items-center justify-center shrink-0"
                      >
                        <ChevronRight
                          size={20}
                          className={`transition-transform duration-300 ease-in-out ${
                            isExpanded ? "rotate-90 text-emerald-400" : "rotate-0 text-slate-400 group-hover/role:text-slate-300"
                          }`}
                        />
                      </span>
                    </div>

                    {/* Description preview with ellipsis + expand/collapse toggle */}
                    <div
                      id={`exp-desc-${exp.id}`}
                      onClick={(e) => e.stopPropagation()}
                      className="pt-1 cursor-default"
                    >
                      {exp.description ? (
                        <div className="border-l-2 border-emerald-500/40 pl-4 py-2 bg-black/30 rounded-r-lg space-y-2">
                          <p
                            className={`text-sm sm:text-base text-slate-300/90 leading-relaxed whitespace-pre-line font-normal ${
                              isExpanded ? "" : "line-clamp-2"
                            }`}
                          >
                            {exp.description}
                          </p>
                          <button
                            type="button"
                            onClick={() => toggleExpand(exp.id)}
                            aria-expanded={isExpanded}
                            aria-controls={`exp-desc-${exp.id}`}
                            className="inline-flex items-center gap-1 text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
                          >
                            <span>{isExpanded ? "Ver menos" : "Ver más"}</span>
                          </button>
                        </div>
                      ) : (
                        <p className="text-xs font-mono text-slate-500 italic pl-4 py-1">
                          Descripción detallada en preparación.
                        </p>
                      )}
                    </div>

                    {/* Tech stack as clean inline tags aligned in their own column */}
                    {parsedSkills.length > 0 && (
                      <div className="pt-2 flex items-start gap-2.5 sm:gap-3 font-mono text-xs text-slate-400">
                        <span className="text-slate-600 font-semibold shrink-0 select-none pt-0.5">
                          Tech:
                        </span>
                        <ExperienceTechList skills={parsedSkills} />
                      </div>
                    )}
                  </div>

                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

      </div>
    </section>
  );
}
