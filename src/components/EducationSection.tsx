"use client";

import React, { useState } from "react";
import { ChevronRight } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "./ScrollReveal";

export interface EducationItem {
  id: number;
  institution: string;
  degree: string;
  field_of_study: string;
  start_year: string;
  end_year: string;
  description: string;
}

interface EducationSectionProps {
  education: EducationItem[];
  sectionNumber?: string;
}

export function EducationSection({
  education,
  sectionNumber = "04",
}: EducationSectionProps) {
  const [expandedIds, setExpandedIds] = useState<Record<number, boolean>>({});

  const toggleExpand = (id: number) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section id="estudios" className="scroll-mt-20 pt-16 sm:pt-20 pb-28 border-t border-white/5 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Editorial Section Header */}
        <ScrollReveal yOffset={20}>
          <div className="flex flex-col items-start mb-12 sm:mb-14">
            <h2 className="text-sm sm:text-base font-mono font-medium tracking-wider text-emerald-400 uppercase flex items-center gap-2.5">
              <span className="w-6 sm:w-8 h-px bg-emerald-400/70" aria-hidden="true" />
              <span>{sectionNumber} / Formación</span>
            </h2>
          </div>
        </ScrollReveal>

        {/* Education List */}
        <StaggerContainer
          staggerDelay={0.08}
          className="space-y-6 sm:space-y-8"
        >
          {education.map((item) => {
            const isExpanded = !!expandedIds[item.id];

            return (
              <StaggerItem key={item.id} yOffset={16}>
                <div className="p-6 sm:p-8 rounded-2xl bg-white/[0.04] grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
                  {/* Left Column: Years / Timeline & Institution */}
                  <div className="md:col-span-4 font-mono space-y-1">
                    <span className="text-xs text-emerald-400 font-semibold tracking-wide">
                      {item.start_year} — {item.end_year}
                    </span>
                    <p className="text-xs text-slate-400 font-sans mt-0.5">
                      {item.institution}
                    </p>
                  </div>

                  {/* Right Column: Degree Header (Interactive with chevron) & Expandable Description */}
                  <div className="md:col-span-8 space-y-2">
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => toggleExpand(item.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          toggleExpand(item.id);
                        }
                      }}
                      aria-expanded={isExpanded}
                      aria-controls={`edu-desc-${item.id}`}
                      aria-label={isExpanded ? `Ocultar descripción de ${item.degree}` : `Mostrar descripción de ${item.degree}`}
                      className="group/degree inline-flex items-center gap-2 cursor-pointer focus:outline-none select-none max-w-full"
                    >
                      <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight transition-colors duration-300 group-hover/degree:text-slate-400 min-w-0">
                        {item.degree}
                      </h3>

                      <span className="p-1 text-slate-400 hover:text-white transition-colors duration-200 inline-flex items-center justify-center shrink-0">
                        <ChevronRight
                          size={18}
                          className={`transition-transform duration-300 ease-in-out ${
                            isExpanded
                              ? "rotate-90 text-emerald-400"
                              : "rotate-0 text-slate-400 group-hover/degree:text-slate-300"
                          }`}
                        />
                      </span>
                    </div>

                    {item.field_of_study && (
                      <p className="text-xs font-mono text-cyan-400/90">
                        {item.field_of_study}
                      </p>
                    )}

                    {/* Description preview with ellipsis + expand/collapse toggle */}
                    <div
                      id={`edu-desc-${item.id}`}
                      className="pt-1 cursor-default"
                    >
                      {item.description ? (
                        <div className="border-l-2 border-emerald-500/40 pl-4 py-2 bg-black/30 rounded-r-lg space-y-2">
                          <p
                            className={`text-xs sm:text-sm text-slate-300/90 leading-relaxed whitespace-pre-line font-normal ${
                              isExpanded ? "" : "line-clamp-2"
                            }`}
                          >
                            {item.description}
                          </p>
                          <button
                            type="button"
                            onClick={() => toggleExpand(item.id)}
                            aria-expanded={isExpanded}
                            aria-controls={`edu-desc-${item.id}`}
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
                  </div>

                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

      </div>
    </section>
  );
}
