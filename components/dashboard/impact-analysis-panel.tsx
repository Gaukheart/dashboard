"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  TrendingDown,
  TrendingUp,
  Shield,
  CheckCircle,
  Loader2,
  Rocket,
  ChevronLeft,
  Lock,
  RotateCcw,
  PartyPopper,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";
import type { WorkflowState } from "@/app/dashboard/page";

interface ImpactAnalysisPanelProps {
  workflowState: WorkflowState;
  onSolutionApplied: () => void;
  onPrevStep: () => void;
  onResetWorkflow: () => void;
}

const impactData = {
  "power-mode": {
    title: "Power Mode Adjustment",
    metrics: [
      {
        label: "Error Rate",
        before: 4.2,
        after: 3.57,
        unit: "%",
        isLowerBetter: true,
      },
      {
        label: "Model Quality",
        before: 94.7,
        after: 95.8,
        unit: "%",
        isLowerBetter: false,
      },
      {
        label: "Lifetime Extension",
        before: 0,
        after: 8,
        unit: "%",
        isLowerBetter: false,
      },
      {
        label: "Risk Score",
        before: 6.8,
        after: 4.2,
        unit: "",
        isLowerBetter: true,
      },
    ],
    summary:
      "Implementing power conservation mode will reduce energy consumption by 20%, significantly extending battery lifespan.",
  },
  "thermal-strategy": {
    title: "Thermal Strategy Optimization",
    metrics: [
      {
        label: "Error Rate",
        before: 7.1,
        after: 4.83,
        unit: "%",
        isLowerBetter: true,
      },
      {
        label: "Model Quality",
        before: 91.2,
        after: 94.6,
        unit: "%",
        isLowerBetter: false,
      },
      {
        label: "Lifetime Extension",
        before: 0,
        after: 12,
        unit: "%",
        isLowerBetter: false,
      },
      {
        label: "Risk Score",
        before: 8.5,
        after: 3.1,
        unit: "",
        isLowerBetter: true,
      },
    ],
    summary:
      "Adaptive thermal management will stabilize Module B temperatures within nominal range, preventing cascading failures.",
  },
  "retrain-model": {
    title: "ML Model Retraining",
    metrics: [
      {
        label: "Error Rate",
        before: 5.8,
        after: 5.34,
        unit: "%",
        isLowerBetter: true,
      },
      {
        label: "Model Quality",
        before: 97.3,
        after: 98.1,
        unit: "%",
        isLowerBetter: false,
      },
      {
        label: "Lifetime Extension",
        before: 0,
        after: 3,
        unit: "%",
        isLowerBetter: false,
      },
      {
        label: "Risk Score",
        before: 4.2,
        after: 3.6,
        unit: "",
        isLowerBetter: true,
      },
    ],
    summary:
      "Retraining with recent telemetry will improve anomaly detection accuracy for communication system patterns.",
  },
  "predictive-maintenance": {
    title: "Predictive Maintenance",
    metrics: [
      {
        label: "Error Rate",
        before: 5.5,
        after: 4.29,
        unit: "%",
        isLowerBetter: true,
      },
      {
        label: "Model Quality",
        before: 95.4,
        after: 96.8,
        unit: "%",
        isLowerBetter: false,
      },
      {
        label: "Lifetime Extension",
        before: 0,
        after: 15,
        unit: "%",
        isLowerBetter: false,
      },
      {
        label: "Risk Score",
        before: 7.2,
        after: 2.8,
        unit: "",
        isLowerBetter: true,
      },
    ],
    summary:
      "Proactive maintenance scheduling will address potential failures before they occur, maximizing operational lifespan.",
  },
};

export function ImpactAnalysisPanel({
  workflowState,
  onSolutionApplied,
  onPrevStep,
  onResetWorkflow,
}: ImpactAnalysisPanelProps) {
  const [isApplying, setIsApplying] = useState(false);

  const isUnlocked = workflowState.decisionSelected !== null;
  const selectedDecision = workflowState.decisionSelected;
  const isApplied = workflowState.solutionApplied;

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
          Select an AI recommendation first to unlock the impact analysis.
        </p>
        <Button variant="outline" onClick={onPrevStep} className="mt-6 bg-transparent">
          <ChevronLeft className="mr-2 h-4 w-4" />
          Go Back to Decisions
        </Button>
      </div>
    );
  }

  const impact =
    impactData[selectedDecision as keyof typeof impactData] ||
    impactData["power-mode"];

  const chartData = impact.metrics.map((m) => ({
    name: m.label,
    before: m.before,
    after: m.after,
  }));

  const handleApply = () => {
    setIsApplying(true);
    setTimeout(() => {
      setIsApplying(false);
      onSolutionApplied();
    }, 2500);
  };

  if (isApplied) {
    return (
      <div className="space-y-6">
        <Card className="border-success/30 bg-success/5">
          <CardContent className="flex flex-col items-center p-12 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-success/20">
              <PartyPopper className="h-10 w-10 text-success" />
            </div>
            <h2 className="mt-6 text-2xl font-bold text-foreground">
              Solution Successfully Applied
            </h2>
            <p className="mt-2 max-w-lg text-muted-foreground">
              The AI-recommended {impact.title.toLowerCase()} has been
              successfully implemented on your satellite systems. All metrics
              will begin updating in real-time.
            </p>

            <div className="mt-8 grid w-full max-w-2xl gap-4 sm:grid-cols-4">
              {impact.metrics.map((metric) => {
                const improvement = metric.isLowerBetter
                  ? metric.before - metric.after
                  : metric.after - metric.before;
                const improvementPercent = metric.before
                  ? ((improvement / metric.before) * 100).toFixed(1)
                  : "0";

                return (
                  <Card key={metric.label} className="border-border bg-card">
                    <CardContent className="p-4 text-center">
                      <p className="text-xs text-muted-foreground">
                        {metric.label}
                      </p>
                      <p className="mt-1 text-xl font-bold text-success">
                        +{improvementPercent}%
                      </p>
                      <p className="text-xs text-muted-foreground">improved</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <Button onClick={onResetWorkflow} className="mt-8 gap-2">
              <RotateCcw className="h-4 w-4" />
              Start New Analysis
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            Step 3: Solution Impact View
          </h2>
          <p className="text-sm text-muted-foreground">
            Review projected outcomes and apply the AI solution
          </p>
        </div>
        <Badge
          variant="outline"
          className="border-primary/30 bg-primary/10 text-primary"
        >
          {impact.title}
        </Badge>
      </div>

      {/* Impact Summary */}
      <Card className="border-border bg-card">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
              <Rocket className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">
                Projected Outcome
              </h3>
              <p className="mt-1 text-muted-foreground">{impact.summary}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Metrics Comparison */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {impact.metrics.map((metric) => {
          const improvement = metric.isLowerBetter
            ? metric.before - metric.after
            : metric.after - metric.before;
          const improvementPercent = metric.before
            ? ((improvement / metric.before) * 100).toFixed(1)
            : "0";
          const isImproved = improvement > 0;

          return (
            <Card key={metric.label} className="border-border bg-card">
              <CardContent className="p-5">
                <p className="text-sm text-muted-foreground">{metric.label}</p>
                <div className="mt-2 flex items-end justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground line-through">
                      {metric.before}
                      {metric.unit}
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      {metric.after}
                      <span className="text-lg text-muted-foreground">
                        {metric.unit}
                      </span>
                    </p>
                  </div>
                  {improvement !== 0 && (
                    <div
                      className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${
                        isImproved
                          ? "bg-success/10 text-success"
                          : "bg-destructive/10 text-destructive"
                      }`}
                    >
                      {isImproved ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      {improvementPercent}%
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Comparison Chart */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-base text-foreground">
            Before vs After Comparison
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical">
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="oklch(0.25 0.01 260)"
                  horizontal={false}
                />
                <XAxis
                  type="number"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "oklch(0.6 0.01 260)", fontSize: 12 }}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "oklch(0.6 0.01 260)", fontSize: 12 }}
                  width={100}
                />
                <Bar dataKey="before" name="Before" radius={[0, 4, 4, 0]}>
                  {chartData.map((_, index) => (
                    <Cell key={`before-${index}`} fill="oklch(0.4 0.01 260)" />
                  ))}
                </Bar>
                <Bar dataKey="after" name="After" radius={[0, 4, 4, 0]}>
                  {chartData.map((_, index) => (
                    <Cell key={`after-${index}`} fill="oklch(0.65 0.18 250)" />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex items-center justify-center gap-6">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-muted" />
              <span className="text-sm text-muted-foreground">Before</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-primary" />
              <span className="text-sm text-muted-foreground">After</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Navigation & Apply */}
      <Card className="border-primary/30 bg-card">
        <CardContent className="flex flex-col items-center gap-4 p-6 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="hidden h-12 w-12 items-center justify-center rounded-full bg-primary/10 sm:flex">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">
                Ready to Apply Solution
              </h3>
              <p className="text-sm text-muted-foreground">
                Execute AI-recommended action on satellite systems
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={onPrevStep} className="bg-transparent">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
            <Button
              size="lg"
              onClick={handleApply}
              disabled={isApplying}
              className="min-w-44"
            >
              {isApplying ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Applying Solution...
                </>
              ) : (
                <>
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Apply AI Solution
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
