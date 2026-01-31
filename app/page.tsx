"use client";

import { useAuth } from "@/contexts/auth-context";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Satellite,
  Brain,
  Shield,
  TrendingUp,
  ChevronRight,
  Cpu,
  Database,
  Zap,
  Users,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  const handleEnterControlRoom = () => {
    if (isAuthenticated) {
      router.push("/dashboard");
    } else {
      router.push("/login");
    }
  };

  const scrollToArchitecture = () => {
    document
      .getElementById("architecture")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <Satellite className="h-6 w-6 text-primary" />
            <span className="text-lg font-semibold text-foreground">
              SatelliteAI
            </span>
          </div>
          <nav className="hidden items-center gap-8 md:flex">
            <button
              onClick={scrollToArchitecture}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              How It Works
            </button>
            <Link
              href="#benefits"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Benefits
            </Link>
            <Link
              href="#team"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Team
            </Link>
          </nav>
          <Button onClick={handleEnterControlRoom} size="sm">
            {isAuthenticated ? "Go to Dashboard" : "Sign In"}
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-16">
        {/* Background Grid Effect */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(100,100,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(100,100,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-2 text-sm text-muted-foreground">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            ActInSpace 2026 | Airbus-oriented Solution
          </div>

          <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Reduce satellite errors with{" "}
            <span className="text-primary">AI-powered</span> decisions
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground">
            From satellite telemetry to optimized actions using Azure Machine
            Learning. Extend satellite lifetime and minimize operational errors.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              onClick={handleEnterControlRoom}
              className="gap-2"
            >
              Enter AI Control Room
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={scrollToArchitecture}
              className="gap-2 bg-transparent"
            >
              How AI Works
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {[
              { value: "99.7%", label: "Error Detection" },
              { value: "45%", label: "Cost Reduction" },
              { value: "2.5x", label: "Lifetime Extension" },
              { value: "<1s", label: "Response Time" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-primary sm:text-3xl">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section id="architecture" className="border-t border-border py-24 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground">
              How It Works
            </h2>
            <p className="text-muted-foreground">
              AI-driven pipeline from data to decisions
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-4">
            {[
              {
                icon: Satellite,
                title: "Satellite Data",
                description:
                  "Real-time telemetry from orbiting satellites",
                step: "01",
              },
              {
                icon: Database,
                title: "Azure ML Analysis",
                description:
                  "Advanced pattern recognition and anomaly detection",
                step: "02",
              },
              {
                icon: Brain,
                title: "On-board AI",
                description:
                  "Intelligent decision engine for autonomous responses",
                step: "03",
              },
              {
                icon: Zap,
                title: "Optimized Actions",
                description:
                  "Automated corrections and preventive measures",
                step: "04",
              },
            ].map((item, index) => (
              <Card
                key={item.title}
                className="group relative overflow-hidden border-border bg-card transition-all hover:border-primary/50"
              >
                <CardContent className="p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <span className="text-2xl font-bold text-border">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mb-2 font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </CardContent>
                {index < 3 && (
                  <div className="absolute right-0 top-1/2 hidden -translate-y-1/2 translate-x-1/2 md:block">
                    <ChevronRight className="h-5 w-5 text-border" />
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="border-t border-border py-24 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground">
              Why This Matters for Airbus
            </h2>
            <p className="text-muted-foreground">
              Enterprise-grade benefits for satellite operations
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Shield,
                title: "Fewer Operational Errors",
                description:
                  "AI-driven monitoring reduces human error by detecting anomalies before they become critical",
              },
              {
                icon: Cpu,
                title: "Automated Decision-Making",
                description:
                  "Real-time responses without ground station intervention",
              },
              {
                icon: TrendingUp,
                title: "Lower Mission Cost",
                description:
                  "Predictive maintenance and optimized resource utilization",
              },
              {
                icon: Satellite,
                title: "Extended Satellite Lifetime",
                description:
                  "Proactive health management extends operational years",
              },
            ].map((benefit) => (
              <Card
                key={benefit.title}
                className="border-border bg-card transition-all hover:border-primary/50"
              >
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                    <benefit.icon className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="mb-2 font-semibold text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="border-t border-border py-24 px-6">
        <div className="mx-auto max-w-4xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground">Our Team</h2>
            <p className="text-muted-foreground">
              ActInSpace 2026 Competitors
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              "Talaibekkyzy Gaukhar",
              "Zhanuzak Akmaral",
              "Sabituly Meiirbek",
              "Zhanatayuly Zhiger",
              "Sakbayev Kanat",
            ].map((member) => (
              <Card key={member} className="border-border bg-card">
                <CardContent className="flex flex-col items-center p-6">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
                    <Users className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <p className="text-center text-sm font-medium text-foreground">
                    {member}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border py-24 px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground">
            Ready to revolutionize satellite operations?
          </h2>
          <p className="mb-8 text-muted-foreground">
            Request a pilot program or partner with us to bring AI-powered
            satellite health monitoring to your fleet.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" onClick={handleEnterControlRoom}>
              Request Pilot Program
            </Button>
            <Button size="lg" variant="outline">
              Partner With Us
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <Satellite className="h-5 w-5 text-primary" />
            <span className="font-semibold text-foreground">SatelliteAI</span>
          </div>
          <p className="text-sm text-muted-foreground">
            ActInSpace 2026 | Airbus-oriented Solution
          </p>
        </div>
      </footer>
    </div>
  );
}
