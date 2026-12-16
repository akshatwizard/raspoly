import { notFound } from "next/navigation";

// Any unknown URL ends up here so the 404 page renders inside the brand layout.
export default function CatchAll() {
  notFound();
}
