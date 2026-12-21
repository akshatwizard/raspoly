import React from "react";
import { getBrand } from "@/config/getBrand";
import PolicyTabs from "@/components/PolicyTabs/PolicyTabs";

export function generateMetadata({ params }) {
  const brand = getBrand(params);
  return {
    title: `Our Policies | ${brand.legalName}`,
    description:
      "Quality, Product Safety & Quality, Food Safety & Quality and Environment policies.",
  };
}

export default function Page() {
  return (
    <section className="sectionContainer">
      <div className="container">
        <div className="section-title-wrap without-tab mb-4">
          <h1 className="section-title mb-3">Our Policies</h1>
        </div>
        <PolicyTabs />
      </div>
    </section>
  );
}
