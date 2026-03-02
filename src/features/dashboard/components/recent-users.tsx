import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/shared/components/ui/avatar";

interface User {
  id: string;
  name: string;
  email: string;
  image: string | null;
  createdAt: Date;
}

interface RecentUsersProps {
  users: User[];
}

export function RecentUsers({ users }: RecentUsersProps) {
  return (
    <div className="space-y-8">
      {users.map((user) => (
        <div key={user.id} className="flex items-center">
          <Avatar className="h-9 w-9">
            <AvatarImage src={user.image || ""} alt="Avatar" />
            <AvatarFallback>
              {user.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="ml-4 space-y-1">
            <p className="font-medium text-sm leading-none">{user.name}</p>
            <p className="text-muted-foreground text-sm">{user.email}</p>
          </div>
          <div className="ml-auto font-medium text-xs text-muted-foreground">
            {new Date(user.createdAt).toLocaleDateString()}
          </div>
        </div>
      ))}
      {users.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <p className="text-muted-foreground text-sm">
            No recent users found.
          </p>
        </div>
      )}
    </div>
  );
}
