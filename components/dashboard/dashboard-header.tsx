"use client";

import { useAuth } from "@/contexts/auth-context";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Satellite, User, LogOut, Settings, Lock, Check } from "lucide-react";
import type { WorkflowState } from "@/app/dashboard/page";

interface DashboardHeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  workflowState: WorkflowState;
}

const tabs = [
  { id: "overview", label: "Overview", requiresWorkflow: false },
  { id: "metrics", label: "ML Metrics", requiresWorkflow: true, step: 1 },
  { id: "decisions", label: "AI Decisions", requiresWorkflow: true, step: 2 },
  { id: "impact", label: "Impact Analysis", requiresWorkflow: true, step: 3 },
];

export function DashboardHeader({
  activeTab,
  onTabChange,
  workflowState,
}: DashboardHeaderProps) {
  const { user, logout } = useAuth();

  const canAccessTab = (tabId: string) => {
    if (tabId === "overview" || tabId === "metrics") return true;
    if (tabId === "decisions") return workflowState.metricsReviewed;
    if (tabId === "impact") return workflowState.decisionSelected !== null;
    return true;
  };

  const isTabCompleted = (tabId: string) => {
    if (tabId === "metrics") return workflowState.metricsReviewed;
    if (tabId === "decisions") return workflowState.decisionSelected !== null;
    if (tabId === "impact") return workflowState.solutionApplied;
    return false;
  };

  return (
    <header className="border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <Satellite className="h-6 w-6 text-primary" />
            <span className="text-lg font-semibold text-foreground">
              SatelliteAI
            </span>
            <span className="ml-2 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
              Control Room
            </span>
          </div>

          <nav className="hidden items-center gap-1 md:flex">
            {tabs.map((tab) => {
              const canAccess = canAccessTab(tab.id);
              const isCompleted = isTabCompleted(tab.id);
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => canAccess && onTabChange(tab.id)}
                  disabled={!canAccess}
                  className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    !canAccess
                      ? "cursor-not-allowed opacity-50"
                      : isActive
                        ? "bg-secondary text-foreground"
                        : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                  }`}
                >
                  {tab.requiresWorkflow && !canAccess && (
                    <Lock className="h-3.5 w-3.5" />
                  )}
                  {tab.requiresWorkflow && isCompleted && (
                    <Check className="h-3.5 w-3.5 text-success" />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2 text-sm sm:flex">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            <span className="text-muted-foreground">Systems Online</span>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="gap-2 bg-transparent"
              >
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                  <User className="h-4 w-4 text-primary" />
                </div>
                <span className="hidden sm:inline">{user?.name}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <div className="px-2 py-2">
                <p className="text-sm font-medium text-foreground">
                  {user?.name}
                </p>
                <p className="text-xs text-muted-foreground">{user?.email}</p>
                <p className="text-xs text-muted-foreground">{user?.role}</p>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={logout} className="text-destructive">
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="flex items-center gap-1 overflow-x-auto border-t border-border px-6 py-2 md:hidden">
        {tabs.map((tab) => {
          const canAccess = canAccessTab(tab.id);
          const isCompleted = isTabCompleted(tab.id);
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => canAccess && onTabChange(tab.id)}
              disabled={!canAccess}
              className={`flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                !canAccess
                  ? "cursor-not-allowed opacity-50"
                  : isActive
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:bg-secondary/50"
              }`}
            >
              {tab.requiresWorkflow && !canAccess && (
                <Lock className="h-3 w-3" />
              )}
              {tab.requiresWorkflow && isCompleted && (
                <Check className="h-3 w-3 text-success" />
              )}
              {tab.label}
            </button>
          );
        })}
      </div>
    </header>
  );
}
