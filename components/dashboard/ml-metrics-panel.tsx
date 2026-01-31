"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Info,
  TrendingUp,
  TrendingDown,
  Minus,
  ChevronRight,
  CheckCircle,
} from "lucide-react";
import {
  XAxis,
  YAxis,
  ResponsiveContainer,
  CartesianGrid,
  Area,
  AreaChart,
} from "recharts";
import type { WorkflowState } from "@/app/dashboard/page";

interface MLMetricsPanelProps {
  workflowState: WorkflowState;
  onMetricsReviewed: (metrics: string[]) => void;
  onNextStep: () => void;
}

const mlMetrics = [
  {
    id: "accuracy",
    name: "Accuracy",
    value: 97.3,
    unit: "%",
    trend: "up",
    change: "+0.8%",
    description:
      "The proportion of correct predictions among the total number of cases examined. Higher is better.",
    relatedIssue: "Overall model performance for anomaly detection",
  },
  {
    id: "precision",
    name: "Precision",
    value: 94.7,
    unit: "%",
    trend: "up",
    change: "+1.2%",
    description:
      "Of all positive predictions, how many were actually correct. High precision means fewer false alarms.",
    relatedIssue: "Battery degradation prediction",
  },
  {
    id: "recall",
    name: "Recall",
    value: 96.1,
    unit: "%",
    trend: "stable",
    change: "+0.1%",
    description:
      "Of all actual positives, how many were correctly identified. High recall means fewer missed issues.",
    relatedIssue: "Thermal instability detection",
  },
  {
    id: "f1-score",
    name: "F1-Score",
    value: 95.4,
    unit: "%",
    trend: "up",
    change: "+0.6%",
    description:
      "Harmonic mean of precision and recall. Balanced measure of model performance.",
    relatedIssue: "Communication anomaly classification",
  },
  {
    id: "auc",
    name: "AUC",
    value: 0.987,
    unit: "",
    trend: "up",
    change: "+0.003",
    description:
      "Area Under the ROC Curve. Measures the model's ability to distinguish between classes.",
    relatedIssue: "Overall classification confidence",
  },
  {
    id: "log-loss",
    name: "Avg Log Loss",
    value: 0.042,
    unit: "",
    trend: "down",
    change: "-0.008",
    description:
      "Measures the uncertainty of predictions. Lower values indicate more confident predictions.",
    relatedIssue: "Prediction confidence levels",
  },
];

const trainingHistory = [
  { epoch: 1, loss: 0.45, accuracy: 78 },
  { epoch: 2, loss: 0.32, accuracy: 85 },
  { epoch: 3, loss: 0.21, accuracy: 89 },
  { epoch: 4, loss: 0.15, accuracy: 92 },
  { epoch: 5, loss: 0.11, accuracy: 94 },
  { epoch: 6, loss: 0.08, accuracy: 95.5 },
  { epoch: 7, loss: 0.06, accuracy: 96.5 },
  { epoch: 8, loss: 0.05, accuracy: 97 },
  { epoch: 9, loss: 0.044, accuracy: 97.2 },
  { epoch: 10, loss: 0.042, accuracy: 97.3 },
];

const TrendIcon = ({ trend }: { trend: string }) => {
  switch (trend) {
    case "up":
      return <TrendingUp className="h-4 w-4 text-success" />;
    case "down":
      return <TrendingDown className="h-4 w-4 text-success" />;
    default:
      return <Minus className="h-4 w-4 text-muted-foreground" />;
  }
};

export function MLMetricsPanel({
  workflowState,
  onMetricsReviewed,
  onNextStep,
}: MLMetricsPanelProps) {
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>(
    workflowState.selectedMetrics
  );
  const [reviewProgress, setReviewProgress] = useState(0);

  const isReviewed = workflowState.metricsReviewed;

  useEffect(() => {
    // Simulate review progress when metrics are selected
    if (selectedMetrics.length > 0 && !isReviewed) {
      const progress = Math.min((selectedMetrics.length / 3) * 100, 100);
      setReviewProgress(progress);
    }
  }, [selectedMetrics, isReviewed]);

  const handleMetricClick = (metricId: string) => {
    if (isReviewed) return;

    setSelectedMetrics((prev) => {
      if (prev.includes(metricId)) {
        return prev.filter((id) => id !== metricId);
      }
      return [...prev, metricId];
    });
  };

  const handleConfirmReview = () => {
    onMetricsReviewed(selectedMetrics);
  };

  const canProceed = selectedMetrics.length >= 2;

  return (
    <TooltipProvider>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              Step 1: Azure Machine Learning Metrics
            </h2>
            <p className="text-sm text-muted-foreground">
              {isReviewed
                ? "Metrics analysis complete. Proceed to AI decisions."
                : "Review and select at least 2 key metrics to analyze anomalies"}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {isReviewed ? (
              <Badge
                variant="outline"
                className="border-success/30 bg-success/10 text-success"
              >
                <CheckCircle className="mr-1 h-3 w-3" />
                Review Complete
              </Badge>
            ) : (
              <Badge
                variant="outline"
                className="border-primary/30 bg-primary/10 text-primary"
              >
                {selectedMetrics.length}/2 metrics selected
              </Badge>
            )}
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mlMetrics.map((metric) => {
            const isSelected = selectedMetrics.includes(metric.id);

            return (
              <Tooltip key={metric.id}>
                <TooltipTrigger asChild>
                  <Card
                    className={`cursor-pointer border-border bg-card transition-all ${
                      isSelected
                        ? "border-primary ring-1 ring-primary/20"
                        : "hover:border-primary/50"
                    } ${isReviewed && !isSelected ? "opacity-50" : ""}`}
                    onClick={() => handleMetricClick(metric.id)}
                  >
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-medium text-muted-foreground">
                              {metric.name}
                            </p>
                            <Info className="h-3.5 w-3.5 text-muted-foreground/50" />
                            {isSelected && (
                              <CheckCircle className="h-3.5 w-3.5 text-primary" />
                            )}
                          </div>
                          <p className="mt-1 text-2xl font-bold text-foreground">
                            {metric.value}
                            <span className="text-lg text-muted-foreground">
                              {metric.unit}
                            </span>
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <TrendIcon trend={metric.trend} />
                          <span
                            className={`text-xs ${
                              metric.trend === "stable"
                                ? "text-muted-foreground"
                                : "text-success"
                            }`}
                          >
                            {metric.change}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TooltipTrigger>
                <TooltipContent side="top" className="max-w-xs">
                  <p className="font-medium">{metric.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {metric.description}
                  </p>
                  <p className="mt-2 text-xs text-primary">
                    Related: {metric.relatedIssue}
                  </p>
                </TooltipContent>
              </Tooltip>
            );
          })}
        </div>

        {/* Training History Chart */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-base text-foreground">
              Training Log Loss History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trainingHistory}>
                  <defs>
                    <linearGradient id="lossGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="5%"
                        stopColor="oklch(0.65 0.18 250)"
                        stopOpacity={0.3}
                      />
                      <stop
                        offset="95%"
                        stopColor="oklch(0.65 0.18 250)"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="oklch(0.25 0.01 260)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="epoch"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "oklch(0.6 0.01 260)", fontSize: 12 }}
                    label={{
                      value: "Epoch",
                      position: "bottom",
                      fill: "oklch(0.6 0.01 260)",
                      fontSize: 12,
                    }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "oklch(0.6 0.01 260)", fontSize: 12 }}
                    label={{
                      value: "Loss",
                      angle: -90,
                      position: "insideLeft",
                      fill: "oklch(0.6 0.01 260)",
                      fontSize: 12,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="loss"
                    stroke="oklch(0.65 0.18 250)"
                    strokeWidth={2}
                    fill="url(#lossGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Model Info */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="border-border bg-card">
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground">Training Dataset</p>
              <p className="mt-1 text-xl font-bold text-foreground">2.4M</p>
              <p className="text-xs text-muted-foreground">telemetry records</p>
            </CardContent>
          </Card>
          <Card className="border-border bg-card">
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground">Last Retrained</p>
              <p className="mt-1 text-xl font-bold text-foreground">6 hours</p>
              <p className="text-xs text-muted-foreground">ago</p>
            </CardContent>
          </Card>
          <Card className="border-border bg-card">
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground">Inference Time</p>
              <p className="mt-1 text-xl font-bold text-foreground">12ms</p>
              <p className="text-xs text-muted-foreground">average latency</p>
            </CardContent>
          </Card>
        </div>

        {/* Navigation */}
        <Card className="border-border bg-card">
          <CardContent className="flex flex-col items-center justify-between gap-4 p-4 sm:flex-row">
            <div className="text-center sm:text-left">
              {isReviewed ? (
                <p className="text-sm text-success">
                  Metrics reviewed. You can now select an AI recommendation.
                </p>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Select at least 2 metrics to analyze, then confirm your review to
                  proceed.
                </p>
              )}
            </div>
            <div className="flex items-center gap-3">
              {!isReviewed && (
                <Button
                  variant="outline"
                  onClick={handleConfirmReview}
                  disabled={!canProceed}
                  className="bg-transparent"
                >
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Confirm Review
                </Button>
              )}
              <Button
                onClick={onNextStep}
                disabled={!isReviewed}
                className="gap-2"
              >
                Continue to AI Decisions
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </TooltipProvider>
  );
}
