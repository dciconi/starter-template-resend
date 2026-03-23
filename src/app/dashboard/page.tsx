import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { projects } from "@/db/schema";
import { eq } from "drizzle-orm";
import { createProject, deleteProject } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default async function DashboardPage() {
  const session = await auth();
  const userProjects = await db
    .select()
    .from(projects)
    .where(eq(projects.userId, session!.user!.id!));

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, {session!.user!.name ?? session!.user!.email}
        </p>
      </div>

      {/* Add project form */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-lg">New project</CardTitle>
          <CardDescription>Add a project to get started.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={createProject} className="flex gap-2">
            <Input
              name="name"
              placeholder="Project name"
              required
              className="flex-1"
            />
            <Input
              name="description"
              placeholder="Description (optional)"
              className="flex-1"
            />
            <Button type="submit">Add</Button>
          </form>
        </CardContent>
      </Card>

      {/* Project list */}
      {userProjects.length === 0 ? (
        <p className="text-center text-sm text-muted-foreground py-12">
          No projects yet. Create one above.
        </p>
      ) : (
        <div className="space-y-3">
          {userProjects.map((project) => (
            <Card key={project.id}>
              <CardContent className="flex items-center justify-between py-4">
                <div>
                  <p className="font-medium">{project.name}</p>
                  {project.description && (
                    <p className="text-sm text-muted-foreground">
                      {project.description}
                    </p>
                  )}
                  <Badge variant="secondary" className="mt-1 text-xs">
                    {project.createdAt.toLocaleDateString()}
                  </Badge>
                </div>
                <form action={deleteProject}>
                  <input type="hidden" name="id" value={project.id} />
                  <Button variant="ghost" size="sm" type="submit">
                    Delete
                  </Button>
                </form>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
