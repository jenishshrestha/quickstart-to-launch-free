"use client";

import { LayoutGrid, List } from "lucide-react";
import { DataTable } from "@/shared/components/data-table/data-table";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/shared/components/ui/avatar";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";
import { getInitials } from "@/shared/lib/utils";
import { useUIStore } from "@/shared/stores/global-store";
import { useUsers } from "../hooks/use-users";
import { userColumns } from "./user-columns";

import { useQueryClient } from "@tanstack/react-query";
import { FullPageLoader } from "@/shared/components/full-page-loader";
import { CreateUserSheet } from "./create-user-sheet";

export function UsersListing() {
  const { data: users, isLoading, error } = useUsers();
  const queryClient = useQueryClient();

  // Zustand State
  const viewMode = useUIStore((state) => state.viewMode);
  const toggleViewMode = useUIStore((state) => state.toggleViewMode);

  if (error) {
    return <div className="p-4 text-destructive">Failed to load users</div>;
  }

  if (isLoading) {
    return <FullPageLoader />;
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-bold text-3xl tracking-tight">Users</h1>
          <p className="text-muted-foreground">
            Manage platform users and their roles.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <CreateUserSheet
            onSuccess={() =>
              queryClient.invalidateQueries({ queryKey: ["users"] })
            }
          />

          {/* Toggle Button using Zustand */}
          <Button
            variant="outline"
            size="sm"
            onClick={toggleViewMode}
            className="gap-2"
          >
            {viewMode === "grid" ? (
              <>
                <List className="h-4 w-4" />
                <span>Table View</span>
              </>
            ) : (
              <>
                <LayoutGrid className="h-4 w-4" />
                <span>Grid View</span>
              </>
            )}
          </Button>
        </div>
      </div>

      {viewMode === "list" ? (
        // TanStack Table Integration
        <DataTable columns={userColumns} data={users || []} filterKey="name" />
      ) : (
        // Grid View Integration
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {users?.map((user) => (
            <Card
              key={user.id}
              className="group flex flex-col justify-between transition-colors hover:border-primary/50"
            >
              <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                <Avatar className="h-12 w-12 border-2 border-background bg-muted shadow-sm">
                  {user.image && (
                    <AvatarImage src={user.image} alt={user.name} />
                  )}
                  <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col overflow-hidden">
                  <CardTitle className="truncate text-base">
                    {user.name}
                  </CardTitle>
                  <CardDescription className="truncate">
                    {user.email}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex items-center justify-between pt-4">
                <Badge variant={user.emailVerified ? "default" : "secondary"}>
                  {user.emailVerified ? "Verified" : "Unverified"}
                </Badge>
                <div className="text-muted-foreground text-sm">
                  Joined {new Date(user.createdAt).toLocaleDateString()}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
