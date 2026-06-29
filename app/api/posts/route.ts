import { getAllPosts } from "@/lib/posts";
import { NextResponse } from "next/server";

export async function GET() {
  const posts = getAllPosts().map(({ content: _c, ...rest }) => rest);
  return NextResponse.json(posts);
}
