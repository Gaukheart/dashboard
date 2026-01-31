"use client";

import { Check, Lock, ChevronRight } from "lucide-react";
import type { WorkflowState } from "@/app/dashboard/page";

interface WorkflowProgressProps {
  activeTab: string;
  workflowState: WorkflowState;
  onTabChange: (tab: string) => void;
}

const workflowSteps = [
  {
    id: "metrics",
    label: "Analyze ML Metrics",
    description: "Review model performance",
  },
  {
    id: "decisions",
    label: "Select AI Decision",
    description: "Choose recommendation",
  },
  {
    id: "impact",
    label: "Apply Solution",
    description: "Execute & monitor",
  },
];

export function WorkflowProgress({
  activeTab,
  workflowState,
  onTabChange,
}: WorkflowProgressProps) {
  const getStepStatus = (stepId: string) => {
    const stepIndex = workflowSteps.findIndex((s) => s.id === stepId);
    const activeIndex = workflowSteps.findIndex((s) => s.id === activeTab);

    if (stepId === "metrics") {
      if (workflowState.metricsReviewed) return "completed";
      if (activeTab === "metrics") return "active";
      return "pending";
    }

    if (stepId === "decisions") {
      if (workflowState.decisionSelected) return "completed";
      if (activeTab === "decisions" && workflowState.metricsReviewed)
        return "active";
      if (!workflowState.metricsReviewed) return "locked";
      return "pending";
    }

    if (stepId === "impact") {
      if (workflowState.solutionApplied) return "completed";
      if (activeTab === "impact" && workflowState.decisionSelected)
        return "active";
      if (!workflowState.decisionSelected) return "locked";
      return "pending";
    }

    return "pending";
  };

  const canNavigateToStep = (stepId: string) => {
    if (stepId === "metrics") return true;
    if (stepId === "decisions") return workflowState.metricsReviewed;
    if (stepId === "impact") return workflowState.decisionSelected !== null;
    return false;
  };

  return (
    <div className="mb-8">
      <div className="rounded-xl border border-border bg-card p-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-medium text-foreground">
            AI Analysis Workflow
          </h3>
          <span className="text-xs text-muted-foreground">
            {workflowState.solutionApplied
              ? "Workflow Complete"
              : "Follow the steps to apply AI solutions"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {workflowSteps.map((step, index) => {
            const status = getStepStatus(step.id);
            const canNavigate = canNavigateToStep(step.id);
            const isLast = index === workflowSteps.length - 1;

            return (
              <div key={step.id} className="flex flex-1 items-center">
                <button
                  onClick={() => canNavigate && onTabChange(step.id)}
                  disabled={!canNavigate}
                  className={`flex flex-1 items-center gap-3 rounded-lg p-3 transition-all ${
                    status === "active"
                      ? "bg-primary/10 ring-1 ring-primary/30"
                      : status === "completed"
                        ? "bg-success/5 hover:bg-success/10"
                        : status === "locked"
                          ? "cursor-not-allowed opacity-50"
                          : "hover:bg-secondary/50"
                  }`}
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-medium ${
                      status === "completed"
                        ? "bg-success text-success-foreground"
                        : status === "active"
                          ? "bg-primary text-primary-foreground"
                          : status === "locked"
                            ? "bg-muted text-muted-foreground"
                            : "bg-secondary text-secondary-foreground"
                    }`}
                  >
                    {status === "completed" ? (
                      <Check className="h-4 w-4" />
                    ) : status === "locked" ? (
                      <Lock className="h-3.5 w-3.5" />
                    ) : (
                      index + 1
                    )}
                  </div>
                  <div className="min-w-0 flex-1 text-left">
                    <p
                      className={`text-sm font-medium ${
                        status === "active"
                          ? "text-primary"
                          : status === "completed"
                            ? "text-success"
                            : status === "locked"
                              ? "text-muted-foreground"
                              : "text-foreground"
                      }`}
                    >
                      {step.label}
                    </p>
                    <p className="hidden text-xs text-muted-foreground sm:block">
                      {step.description}
                    </p>
                  </div>
                </button>

                {!isLast && (
                  <ChevronRight className="mx-1 h-4 w-4 shrink-0 text-muted-foreground" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
