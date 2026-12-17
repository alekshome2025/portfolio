"use client";

import Link from "next/link";
import { ChevronDown, Home } from "lucide-react";
import { cn } from "@/lib/utils";

interface BreadcrumbItem {
  label: string;
  href?: string;
  isCurrent?: boolean;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="breadcrumb"
      className={cn(
        "flex items-center text-sm text-muted-foreground",
        className
      )}
    >
      <Link href="/" className="flex items-center hover:text-foreground">
        <Home className="h-4 w-4 mr-1" />
        Главная
      </Link>
      
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <ChevronDown className="h-3 w-3 -rotate-90 opacity-50 mx-2" />
          {item.href && !item.isCurrent ? (
            <Link
              href={item.href}
              className="hover:text-foreground transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-foreground font-medium">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}

import * as React from "react";