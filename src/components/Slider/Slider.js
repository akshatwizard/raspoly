"use client";
import React, { useState } from "react";
import Link from "next/link";

export default function Slider() {
  // Final slide order (client change list, Dec 2026).
  // `fit: "contain"` shows a product photo on white whole instead of cropping.
  const slides = [
    {
      title: "State of Art Technology",
      text: "We are a four-decade-old company that employs the latest technology machines to ensure the best quality at the best price.",
      image: "/assets/images/banner/slider-tape-plant.webp",
    },
    {
      title: "Weaving Strength into Every Thread",
      text: "With advanced weaving technology, we create strong, uniform and durable fabrics designed for demanding packaging applications. Combining modern machinery with consistent quality, we ensure superior fabric strength and uniformity.",
      image: "/assets/images/banner/slider-loom.webp",
    },
    {
      title: "Art of Stitching",
      text: "Bag making needs human hands and we take care of our people so that our customers get flawless stitched bags.",
      image: "/assets/images/banner/slider-2.jpg",
    },
    {
      title: "FROM FIBRE TO FINISHED PACKAGING",
      text: '"One-stop solution for all your packaging needs."',
      image: "/assets/images/about/fiber-to-finish-v2.webp",
    },
    {
      logo: "/assets/images/logo/replast.png",
      text: "We have expertise and required certifications for making up to 100% recycled PP bags, with minimum impact on the strength as compared to virgin bags. We have improved the processes and technology with our focus in this area since the last 15 years. Replast is our trademark and motto.",
      image: "/assets/images/banner/fibc.webp",
      fit: "contain",
    },
    {
      title: "Giving back to Society",
      text: "Little leaf is our unique initiative which promotes recycling and invests 100% proceeds in education of children and tree plantation. Visit www.littleleaf.one to know more about this.",
      image: "/assets/images/banner/slider-7.jpg",
    },
    {
      title: "DCA/DOPW of IOCL",
      text: "",
      image: "/assets/images/banner/slider-8.jpg",
    },
  ];
  const texts = slides.map((sl) => sl.text);

  const [expanded, setExpanded] = useState(Array(texts.length).fill(false));

  const handleClick = (index) => {
    setExpanded((prev) =>
      prev.map((isExpanded, i) => (i === index ? !isExpanded : isExpanded)),
    );
  };

  const truncateText = (text, maxWords = 15) => {
    const wordsArray = text.split(" ");
    return wordsArray.length > maxWords
      ? wordsArray.slice(0, maxWords).join(" ") + "..."
      : text;
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-lg-12">
          <div
            id="carouselExampleAutoplaying"
            className="carousel slide"
            data-bs-ride="carousel"
          >
            <div className="carousel-inner">
              {texts.map((text, index) => (
                <div
                  key={index}
                  className={`carousel-item ${index === 0 ? "active" : ""}`}
                  data-bs-interval="2500"
                >
                  <div className={`swiper-slide animation-style-02${slides[index].logo ? " slide--logo" : ""}`}>
                    <div className="slide-inner style-2">
                      <div className="slide-content text-black">
                        <h2 className="title hide">
                          {slides[index].logo ? (
                            <img
                              src={slides[index].logo}
                              alt="Replast"
                              style={{ width: "300px", maxWidth: "100%" }}
                            />
                          ) : (
                            slides[index].title
                          )}
                        </h2>
                        <h2 className="title show">
                          {slides[index].logo ? (
                            <img
                              src={slides[index].logo}
                              alt="Replast"
                              style={{ width: "300px", maxWidth: "100%" }}
                            />
                          ) : (
                            slides[index].title
                          )}
                        </h2>
                        <p className="short-desc">
                          {expanded[index] ? text : truncateText(text, 100)}
                        </p>
                        {/* phones only (see mobile.css) */}
                        <div className="slide-cta">
                          <Link href="/products" className="slide-cta__btn slide-cta__btn--solid">
                            View Products
                          </Link>
                          <Link href="/contact" className="slide-cta__btn">
                            Get a Quote
                          </Link>
                        </div>
                      </div>
                      <div className="slide-img">
                        <img
                          src={slides[index].image}
                          alt={`Slide Image ${index + 1}`}
                          loading={index === 0 ? "eager" : "lazy"}
                          fetchPriority={index === 0 ? "high" : "auto"}
                          decoding="async"
                          style={
                            slides[index].fit
                              ? {
                                  objectFit: slides[index].fit,
                                  background: "#fff",
                                }
                              : undefined
                          }
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Dots (phones only) */}
            <div className="carousel-indicators slider-dots">
              {texts.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  data-bs-target="#carouselExampleAutoplaying"
                  data-bs-slide-to={i}
                  className={i === 0 ? "active" : ""}
                  aria-current={i === 0 ? "true" : undefined}
                  aria-label={`Slide ${i + 1}`}
                ></button>
              ))}
            </div>

            {/* Carousel Controls */}
            <button
              className="prev"
              type="button"
              data-bs-target="#carouselExampleAutoplaying"
              data-bs-slide="prev"
            >
              <img
                src="/assets/images/back.png"
                alt="Previous"
                className="backBtn"
              />
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="next"
              type="button"
              data-bs-target="#carouselExampleAutoplaying"
              data-bs-slide="next"
            >
              <img
                src="/assets/images/next.png"
                alt="Next"
                className="backBtn"
              />
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
