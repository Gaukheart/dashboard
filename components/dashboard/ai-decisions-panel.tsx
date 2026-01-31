"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Battery,
  Thermometer,
  RefreshCw,
  Wrench,
  ChevronRight,
  ChevronLeft,
  Zap,
  Clock,
  Target,
  CheckCircle,
  Lock,
} from "lucide-react";
import type { WorkflowState } from "@/app/dashboard/page";

interface AIDecisionsPanelProps {
  workflowState: WorkflowState;
  onDecisionSelect: (decision: string) => void;
  onNextStep: () => void;
  onPrevStep: () => void;
}

const aiRecommendations = [
  {
    id: "power-mode",
    title: "Adjust Power Mode",
    description:
      "Switch to energy conservation mode to extend battery lifetime by reducing non-critical system loads",
    icon: Battery,
    priority: "high" as const,
    estimatedImpact: {
      errorReduction: "15%",
      lifetimeExtension: "8%",
      riskReduction: "Medium",
    },
    relatedIssue: "Battery Degradation",
    confidence: 94,
    action: "Reduce power consumption by 20%",
    timeToImplement: "Immediate",
  },
  {
    id: "thermal-strategy",
    title: "Optimize Thermal Strategy",
    description:
      "Implement adaptive thermal management to stabilize Module B temperature variance",
    icon: Thermometer,
    priority: "critical" as const,
    estimatedImpact: {
      errorReduction: "32%",
      lifetimeExtension: "12%",
      riskReduction: "High",
    },
    relatedIssue: "Thermal Instability",
    confidence: 91,
    action: "Activate redundant cooling systems",
    timeToImplement: "2-5 minutes",
  },
  {
    id: "retrain-model",
    title: "Retrain ML Model",
    description:
      "Incorporate recent anomaly patterns to improve prediction accuracy for communication systems",
    icon: RefreshCw,
    priority: "medium" as const,
    estimatedImpact: {
      errorReduction: "8%",
      lifetimeExtension: "3%",
      riskReduction: "Low",
    },
    relatedIssue: "Communication Anomalies",
    confidence: 87,
    action: "Schedule automated retraining cycle",
    timeToImplement: "15 minutes",
  },
  {
    id: "predictive-maintenance",
    title: "Schedule Predictive Maintenance",
    description:
      "Proactively service components before predicted failure window based on degradation analysis",
    icon: Wrench,
    priority: "medium" as const,
    estimatedImpact: {
      errorReduction: "22%",
      lifetimeExtension: "15%",
      riskReduction: "High",
    },
    relatedIssue: "All Systems",
    confidence: 89,
    action: "Queue maintenance for next orbital window",
    timeToImplement: "Next orbit (~90 min)",
  },
];

const getPriorityColor = (priority: "critical" | "high" | "medium") => {
  switch (priority) {
    case "critical":
      return "bg-destructive/10 text-destructive border-destructive/30";
    case "high":
      return "bg-warning/10 text-warning border-warning/30";
    default:
      return "bg-primary/10 text-primary border-primary/30";
  }
};

export function AIDecisionsPanel({
  workflowState,
  onDecisionSelect,
  onNextStep,
  onPrevStep,
}: AIDecisionsPanelProps) {
  const isUnlocked = workflowState.metricsReviewed;
  const selectedDecision = workflowState.decisionSelected;
  const hasSelection = selectedDecision !== null;

  if (!isUnlocked) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center rounded-xl border border-border bg-card p-8">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
          <Lock className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="mt-4 text-lg font-semibold text-foreground">
          Step Locked
        </h3>
        <p className="mt-2 max-w-md text-center text-sm text-muted-foreground">
          Complete the ML Metrics analysis first to unlock AI Decision
          recommendations.
        </p>
        <Button variant="outline" onClick={onPrevStep} className="mt-6 bg-transparent">
          <ChevronLeft className="mr-2 h-4 w-4" />
          Go Back to Metrics
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            Step 2: AI Decision Engine
          </h2>
          <p className="text-sm text-muted-foreground">
            {hasSelection
              ? "Decision selected. Review impact analysis to apply the solution."
              : "Select one recommendation based on your metrics analysis"}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {hasSelection ? (
            <Badge
              variant="outline"
              className="border-success/30 bg-success/10 text-success"
            >
              <CheckCircle className="mr-1 h-3 w-3" />
              Decision Selected
            </Badge>
          ) : (
            <Badge
              variant="outline"
              className="border-accent/30 bg-accent/10 text-accent"
            >
              <Zap className="mr-1 h-3 w-3" />4 Available Recommendations
            </Badge>
          )}
        </div>
      </div>

      {/* Recommendations Grid */}
      <div className="grid gap-4 lg:grid-cols-2">
        {aiRecommendations.map((rec) => {
          const Icon = rec.icon;
          const isSelected = selectedDecision === rec.id;

          return (
            <Card
              key={rec.id}
              className={`cursor-pointer border-border bg-card transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 ${
                isSelected ? "border-primary ring-2 ring-primary/30" : ""
              } ${hasSelection && !isSelected ? "opacity-50" : ""}`}
              onClick={() => onDecisionSelect(rec.id)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                        rec.priority === "critical"
                          ? "bg-destructive/10"
                          : rec.priority === "high"
                            ? "bg-warning/10"
                            : "bg-primary/10"
                      }`}
                    >
                      <Icon
                        className={`h-5 w-5 ${
                          rec.priority === "critical"
                            ? "text-destructive"
                            : rec.priority === "high"
                              ? "text-warning"
                              : "text-primary"
                        }`}
                      />
                    </div>
                    <div>
                      <CardTitle className="flex items-center gap-2 text-base text-foreground">
                        {rec.title}
                        {isSelected && (
                          <CheckCircle className="h-4 w-4 text-primary" />
                        )}
                      </CardTitle>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        Related: {rec.relatedIssue}
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className={getPriorityColor(rec.priority)}
                  >
                    {rec.priority}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-sm text-muted-foreground">
                  {rec.description}
                </p>

                {/* Metrics */}
                <div className="mb-4 grid grid-cols-3 gap-3 rounded-lg border border-border bg-secondary/30 p-3">
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">Error ↓</p>
                    <p className="font-semibold text-success">
                      {rec.estimatedImpact.errorReduction}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">Lifetime ↑</p>
                    <p className="font-semibold text-primary">
                      {rec.estimatedImpact.lifetimeExtension}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">Risk ↓</p>
                    <p className="font-semibold text-accent">
                      {rec.estimatedImpact.riskReduction}
                    </p>
                  </div>
                </div>

                {/* Action Info */}
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Target className="h-3.5 w-3.5" />
                    {rec.confidence}% confidence
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {rec.timeToImplement}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Navigation */}
      <Card className="border-border bg-card">
        <CardContent className="flex flex-col items-center justify-between gap-4 p-4 sm:flex-row">
          <div className="text-center sm:text-left">
            {hasSelection ? (
              <p className="text-sm text-success">
                Decision selected. View the projected impact and apply the solution.
              </p>
            ) : (
              <p className="text-sm text-muted-foreground">
                Click on a recommendation card to select it for impact analysis.
              </p>
            )}
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={onPrevStep} className="bg-transparent">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Back to Metrics
            </Button>
            <Button onClick={onNextStep} disabled={!hasSelection} className="gap-2">
              View Impact Analysis
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
