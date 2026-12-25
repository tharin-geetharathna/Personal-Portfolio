"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Braces, GitBranch } from "lucide-react";
import { Button } from "@/components/ui/button";

type Tool = { name: string; logo?: string };

const steps = [
  {
    label: "Routing",
    title: "One entry point for multiple agents",
    description: "The orchestration layer classifies each request and routes it to the relevant agents. Redis keeps track of conversation context, sessions, and agent state.",
    tools: [{ name: "Microsoft 365 Agents SDK" }, { name: "Redis", logo: "redis" }],
  },
  {
    label: "HR and GRC",
    title: "Answers and actions in the same conversation",
    description: "Copilot Studio agents answer questions from department knowledge bases and start Power Automate flows. I connected both agents through the Microsoft 365 Agents SDK.",
    tools: [{ name: "Microsoft Copilot Studio", logo: "copilot-studio" }, { name: "Power Automate", logo: "power-automate" }],
  },
  {
    label: "Identity",
    title: "Each request carries the user’s permissions",
    description: "I used Entra ID application registrations and the On-Behalf-Of flow to pass the user’s identity through the orchestration layer. Knowledge sources apply that user’s access permissions.",
    tools: [{ name: "Microsoft Entra ID", logo: "entra-id" }],
  },
] satisfies { label: string; title: string; description: string; tools: Tool[] }[];

export function AxonectWorkflow() {
  const [selected, setSelected] = useState(0);
  const reduceMotion = useReducedMotion();
  const step = steps[selected];

  return (
    <div className="workflow-panel">
      <div className="mb-4 flex items-center gap-2">
        <GitBranch size={17} aria-hidden="true" />
        <h4 className="text-base font-semibold">How the system works</h4>
      </div>
      <div role="group" aria-label="Axonect system details" className="workflow-switch">
        {steps.map((item, index) => (
          <Button key={item.label} variant="ghost" type="button" aria-pressed={selected === index} aria-controls="workflow-detail" onClick={() => setSelected(index)} className="workflow-button min-h-11 rounded-md px-2">
            {selected === index && <motion.span className="workflow-indicator" layoutId={reduceMotion ? undefined : "workflow-indicator"} transition={{ type: "spring", stiffness: 440, damping: 36 }} aria-hidden="true" />}
            <span>{item.label}</span>
          </Button>
        ))}
      </div>
      <div id="workflow-detail" aria-live="polite" className="workflow-detail">
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={step.label}
            initial={reduceMotion ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: -10 }}
            transition={{ duration: reduceMotion ? 0 : 0.18, ease: "easeOut" }}
          >
            <h5 className="font-display text-xl leading-tight font-bold">{step.title}</h5>
            <p className="my-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{step.description}</p>
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {step.tools.map((tool) => (
                <li key={tool.name} className="flex min-h-7 items-center gap-2 text-xs font-semibold">
                  {tool.logo
                    ? <Image src={`/brands/${tool.logo}.svg`} width={19} height={19} alt="" className="shrink-0 object-contain" />
                    : <Braces size={19} aria-hidden="true" className="shrink-0" />}
                  {tool.name}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
