import React from "react";
import FibcProduct from "@/components/FibcProduct/FibcProduct";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/u-panel-bags");
}

export default function page() {
  return <FibcProduct slug="u-panel-bags" />;
}
