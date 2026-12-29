import React from "react";
import FibcProduct from "@/components/FibcProduct/FibcProduct";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/four-panel-bags");
}

export default function page() {
  return <FibcProduct slug="four-panel-bags" />;
}
