import { NextResponse } from "next/server";
import { projects } from "@/lib/data";

export async function GET(request, { params }) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  return NextResponse.json(project);
}
