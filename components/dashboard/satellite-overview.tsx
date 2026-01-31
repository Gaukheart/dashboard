"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Satellite,
  Battery,
  Thermometer,
  Radio,
  AlertTriangle,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

interface SatelliteOverviewProps {
  onIssueClick: (issue: string) => void;
}

const satelliteStatus = {
  name: "AIRBUS-SAT-7",
  status: "warning" as const,
  orbit: "LEO",
  altitude: "550 km",
  uptime: "847 days",
  lastContact: "2 seconds ago",
};

const issues = [
  {
    id: "battery",
    title: "Battery Degradation",
    severity: "warning" as const,
    description: "Capacity reduced to 78%. Predicted failure in 45 days.",
    icon: Battery,
    metrics: { current: "78%", threshold: "70%", trend: "-2.3%/month" },
  },
  {
    id: "thermal",
    title: "Thermal Instability",
    severity: "critical" as const,
    description: "Temperature variance exceeds nominal range in Module B.",
    icon: Thermometer,
    metrics: { current: "+12°C", threshold: "±5°C", trend: "Escalating" },
  },
  {
    id: "communication",
    title: "Communication Anomalies",
    severity: "warning" as const,
    description: "Intermittent signal loss detected on backup channel.",
    icon: Radio,
    metrics: { current: "94.2%", threshold: "99%", trend: "-0.8%/day" },
  },
];

const getSeverityColor = (severity: "warning" | "critical" | "normal") => {
  switch (severity) {
    case "critical":
      return "bg-destructive/10 text-destructive border-destructive/30";
    case "warning":
      return "bg-warning/10 text-warning border-warning/30";
    default:
      return "bg-success/10 text-success border-success/30";
  }
};

const getStatusIcon = (severity: "warning" | "critical" | "normal") => {
  switch (severity) {
    case "critical":
      return AlertCircle;
    case "warning":
      return AlertTriangle;
    default:
      return CheckCircle;
  }
};

export function SatelliteOverview({ onIssueClick }: SatelliteOverviewProps) {
  const StatusIcon = getStatusIcon(satelliteStatus.status);

  return (
    <div className="space-y-6">
      {/* Satellite Status Card */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg text-foreground">
              Satellite Status
            </CardTitle>
            <Badge
              variant="outline"
              className={getSeverityColor(satelliteStatus.status)}
            >
              <StatusIcon className="mr-1 h-3 w-3" />
              {satelliteStatus.status === "warning"
                ? "Warning"
                : satelliteStatus.status === "critical"
                  ? "Critical"
                  : "Normal"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-primary/10">
              <Satellite className="h-10 w-10 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-foreground">
                {satelliteStatus.name}
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div>
                  <p className="text-xs text-muted-foreground">Orbit Type</p>
                  <p className="font-medium text-foreground">
                    {satelliteStatus.orbit}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Altitude</p>
                  <p className="font-medium text-foreground">
                    {satelliteStatus.altitude}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Uptime</p>
                  <p className="font-medium text-foreground">
                    {satelliteStatus.uptime}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Last Contact</p>
                  <p className="font-medium text-accent">
                    {satelliteStatus.lastContact}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Current Issues */}
      <div>
        <h2 className="mb-4 text-lg font-semibold text-foreground">
          Current Issues
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {issues.map((issue) => {
            const Icon = issue.icon;
            return (
              <Card
                key={issue.id}
                className={`cursor-pointer border-border bg-card transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5`}
                onClick={() => onIssueClick(issue.id)}
              >
                <CardContent className="p-5">
                  <div className="mb-3 flex items-start justify-between">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                        issue.severity === "critical"
                          ? "bg-destructive/10"
                          : "bg-warning/10"
                      }`}
                    >
                      <Icon
                        className={`h-5 w-5 ${
                          issue.severity === "critical"
                            ? "text-destructive"
                            : "text-warning"
                        }`}
                      />
                    </div>
                    <Badge
                      variant="outline"
                      className={getSeverityColor(issue.severity)}
                    >
                      {issue.severity}
                    </Badge>
                  </div>
                  <h3 className="mb-1 font-semibold text-foreground">
                    {issue.title}
                  </h3>
                  <p className="mb-4 text-sm text-muted-foreground">
                    {issue.description}
                  </p>
                  <div className="grid grid-cols-3 gap-2 border-t border-border pt-3">
                    <div>
                      <p className="text-xs text-muted-foreground">Current</p>
                      <p className="text-sm font-medium text-foreground">
                        {issue.metrics.current}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Threshold</p>
                      <p className="text-sm font-medium text-foreground">
                        {issue.metrics.threshold}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Trend</p>
                      <p
                        className={`text-sm font-medium ${
                          issue.severity === "critical"
                            ? "text-destructive"
                            : "text-warning"
                        }`}
                      >
                        {issue.metrics.trend}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
