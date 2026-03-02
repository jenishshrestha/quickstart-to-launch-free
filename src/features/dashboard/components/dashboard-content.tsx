"use client";

import { Activity, UserPlus, Users } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";
import { RecentUsers } from "./recent-users";
import { FullPageLoader } from "@/shared/components/full-page-loader";
import { useDashboardMetrics, useRecentUsers } from "../hooks/use-dashboard";

export function DashboardContent() {
  const { data: metrics, isLoading: isMetricsLoading } = useDashboardMetrics();
  const { data: recentUsers, isLoading: isUsersLoading } = useRecentUsers();

  if (isMetricsLoading || isUsersLoading) {
    return <FullPageLoader />;
  }

  const stats = [
    {
      title: "Total Users",
      value: metrics?.totalUsers || 0,
      icon: Users,
      description: "Total registered accounts",
    },
    {
      title: "Active Sessions",
      value: metrics?.activeSessions || 0,
      icon: Activity,
      description: "Current valid sessions",
    },
    {
      title: "New Users",
      value: `+${metrics?.newUsers || 0}`,
      icon: UserPlus,
      description: "Joined in the last 30 days",
    },
    {
      title: "Growth Rate",
      value:
        metrics && metrics.totalUsers > 0
          ? `${((metrics.newUsers / metrics.totalUsers) * 100).toFixed(1)}%`
          : "0%",
      icon: Activity,
      description: "New users vs total base",
    },
  ];

  return (
    <>
      <div className="flex items-center justify-between space-y-2 pb-4">
        <h2 className="font-bold text-3xl tracking-tight">Dashboard</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="font-medium text-sm">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="font-bold text-2xl">{stat.value}</div>
              <p className="text-muted-foreground text-xs">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Overview</CardTitle>
            <CardDescription>
              A snapshot of your application's current health and growth.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex h-[350px] items-center justify-center p-6 text-center">
            <div className="space-y-2">
              <p className="font-medium text-muted-foreground">
                Welcome to your dashboard!
              </p>
              <p className="mx-auto max-w-sm text-muted-foreground text-sm">
                You currently have {metrics?.totalUsers || 0} users registered
                in your application.
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Recent Users</CardTitle>
            <CardDescription>
              The most recent {recentUsers?.length || 0} users who joined.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RecentUsers users={recentUsers || []} />
          </CardContent>
        </Card>
      </div>
    </>
  );
}
