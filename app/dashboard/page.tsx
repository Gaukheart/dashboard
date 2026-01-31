"use client";

import { useState } from "react";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { SatelliteOverview } from "@/components/dashboard/satellite-overview";
import { MLMetricsPanel } from "@/components/dashboard/ml-metrics-panel";
import { AIDecisionsPanel } from "@/components/dashboard/ai-decisions-panel";
import { ImpactAnalysisPanel } from "@/components/dashboard/impact-analysis-panel";
import { WorkflowProgress } from "@/components/dashboard/workflow-progress";

export interface WorkflowState {
  metricsReviewed: boolean;
  selectedMetrics: string[];
  decisionSelected: string | null;
  solutionApplied: boolean;
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [workflowState, setWorkflowState] = useState<WorkflowState>({
    metricsReviewed: false,
    selectedMetrics: [],
    decisionSelected: null,
    solutionApplied: false,
  });

  const handleIssueClick = (issueId: string) => {
    setActiveTab("metrics");
  };

  const handleMetricsReviewed = (metrics: string[]) => {
    setWorkflowState((prev) => ({
      ...prev,
      metricsReviewed: true,
      selectedMetrics: metrics,
    }));
  };

  const handleDecisionSelect = (decisionId: string) => {
    setWorkflowState((prev) => ({
      ...prev,
      decisionSelected: decisionId === prev.decisionSelected ? null : decisionId,
    }));
  };

  const handleSolutionApplied = () => {
    setWorkflowState((prev) => ({
      ...prev,
      solutionApplied: true,
    }));
  };

  const handleNextStep = (currentTab: string) => {
    const steps = ["metrics", "decisions", "impact"];
    const currentIndex = steps.indexOf(currentTab);
    if (currentIndex < steps.length - 1) {
      setActiveTab(steps[currentIndex + 1]);
    }
  };

  const handlePrevStep = (currentTab: string) => {
    const steps = ["metrics", "decisions", "impact"];
    const currentIndex = steps.indexOf(currentTab);
    if (currentIndex > 0) {
      setActiveTab(steps[currentIndex - 1]);
    }
  };

  const handleResetWorkflow = () => {
    setWorkflowState({
      metricsReviewed: false,
      selectedMetrics: [],
      decisionSelected: null,
      solutionApplied: false,
    });
    setActiveTab("metrics");
  };

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return <SatelliteOverview onIssueClick={handleIssueClick} />;
      case "metrics":
        return (
          <MLMetricsPanel
            workflowState={workflowState}
            onMetricsReviewed={handleMetricsReviewed}
            onNextStep={() => handleNextStep("metrics")}
          />
        );
      case "decisions":
        return (
          <AIDecisionsPanel
            workflowState={workflowState}
            onDecisionSelect={handleDecisionSelect}
            onNextStep={() => handleNextStep("decisions")}
            onPrevStep={() => handlePrevStep("decisions")}
          />
        );
      case "impact":
        return (
          <ImpactAnalysisPanel
            workflowState={workflowState}
            onSolutionApplied={handleSolutionApplied}
            onPrevStep={() => handlePrevStep("impact")}
            onResetWorkflow={handleResetWorkflow}
          />
        );
      default:
        return <SatelliteOverview onIssueClick={handleIssueClick} />;
    }
  };

  const isWorkflowTab = ["metrics", "decisions", "impact"].includes(activeTab);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <DashboardHeader
        activeTab={activeTab}
        onTabChange={setActiveTab}
        workflowState={workflowState}
      />
      <main className="flex-1 p-6">
        <div className="mx-auto max-w-7xl">
          {isWorkflowTab && (
            <WorkflowProgress
              activeTab={activeTab}
              workflowState={workflowState}
              onTabChange={setActiveTab}
            />
          )}
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
