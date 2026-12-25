"use client";

import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { TechnologyMark } from "@/components/technology-mark";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { PlatformTool } from "@/lib/portfolio";

const allTools = "All tools";

export function ToolDirectory({ groups }: { groups: { title: string; tools: PlatformTool[] }[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(allTools);
  const categories = [allTools, ...groups.map((group) => group.title)];
  const searchTerm = query.trim().toLowerCase();
  const visibleTools = groups
    .filter((group) => category === allTools || group.title === category)
    .flatMap((group) => group.tools)
    .filter((tool) => tool.name.toLowerCase().includes(searchTerm));

  function resetFilters() {
    setQuery("");
    setCategory(allTools);
  }

  return (
    <div className="tool-directory">
      <div className="tool-directory-header">
        <h2 id="stack-title" className="section-title">Platforms &amp; Tools</h2>
        <div className="tool-search">
          <label htmlFor="tool-query" className="sr-only">Find a tool</label>
          <Search size={18} aria-hidden="true" />
          <Input id="tool-query" type="search" value={query} onChange={(event) => setQuery(event.target.value)}
            placeholder="Find a tool" autoComplete="off" className="min-h-12 bg-background ps-11 text-base"
          />
        </div>
      </div>
      <div className="tool-directory-grid">
        <div role="group" aria-label="Filter tools by category" className="tool-directory-categories">
          {categories.map((label) => (
            <Button key={label} type="button" aria-pressed={category === label} aria-controls="tool-results"
              variant={category === label ? "default" : "ghost"} onClick={() => setCategory(label)}
              className="min-h-11 justify-start px-3.5 text-sm"
            >
              {label}
            </Button>
          ))}
        </div>
        <div className="tool-directory-select">
          <label htmlFor="tool-category" className="sr-only">Tool category</label>
          <select id="tool-category" value={category} onChange={(event) => setCategory(event.target.value)} aria-controls="tool-results">
            {categories.map((label) => <option key={label}>{label}</option>)}
          </select>
          <ChevronDown aria-hidden="true" size={17} />
        </div>
        <div id="tool-results">
          <p className="sr-only" role="status">{visibleTools.length} {visibleTools.length === 1 ? "tool" : "tools"} shown</p>
          {visibleTools.length ? (
            <ul key={category} className="tool-directory-results">
              {visibleTools.map((tool) => (
                <li key={tool.name} className="tool-directory-item">
                  <TechnologyMark tool={tool} />
                  <span>{tool.name}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="tool-directory-empty">
              <p>No tools match your search.</p>
              <Button onClick={resetFilters} type="button" variant="outline" className="mt-3 min-h-11 px-3">Clear filters</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
