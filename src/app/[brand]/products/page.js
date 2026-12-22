import Link from 'next/link'
import React from 'react'
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/products");
}


export default function Products() {
  return (
    <section className="sectionContainer">
      <div className="container">
        <div className="row row-gap-4">
        <div className="section-title-wrap without-tab">
            <h1 className="section-title mb-3">Some Of Our Products Are</h1>
          </div>
          <div className="col-lg-4 col-md-6 col-12">
            <div className="indImg text-center">
              <img loading="lazy" decoding="async"
                src="https://www.raspoly.com/wp-content/uploads/2018/11/1-1024x635.jpg"
                alt="FIBC Bags"
              />
              <Link href='fibc'><h4>FIBC Bags</h4></Link>
            </div>
          </div>

          <div className="col-lg-4 col-md-6 col-12">
            <div className="indImg">
              <img loading="lazy" decoding="async"
                src="https://www.raspoly.com/image/PP-Woven-Bags.jpg"
                alt="PP Woven Bags & Dunnage"
              />
              <Link href='ppws'>
              <h4>PP Woven Bags & Dunnage</h4>
              </Link>
            </div>
          </div>

          <div className="col-lg-4 col-md-6 col-12">
            <div className="indImg">
              <img loading="lazy" decoding="async"
                src="https://www.raspoly.com/image/BOPP-Bags.jpg"
                alt="BOPP, PET Food and Shopping"
              />
              <Link href='bopp'>
              <h4>BOPP, PET Food and Shopping</h4>
              </Link>
            </div>
          </div>

          <div className="col-lg-4 col-md-6 col-12">
            <div className="indImg">
              <img loading="lazy" decoding="async" src="	https://www.raspoly.com/wp-content/uploads/2019/02/Block-Bottom-bags-1.jpg" alt="AD Star Block Bottoms" />
              <Link href='adstar'><h4>AD Star Block Bottoms</h4></Link>
            </div>
          </div>

          <div className="col-lg-4 col-md-6 col-12">
            <div className="indImg">
              <img loading="lazy" decoding="async" src="https://www.raspoly.com/image/Multi-Filament-Yarn.jpg" alt="Multifilament Yarns and threads" />
              <Link href='multifilament-yarn'><h4>Multifilament Yarns and threads</h4></Link>
            </div>
          </div>

          <div className="col-lg-4 col-md-6 col-12">
            <div className="indImg">
              <img loading="lazy" decoding="async" src="https://www.raspoly.com/image/geo.png" alt="Geotextiles" />
              <Link href='geotextiles'><h4>Geotextiles</h4></Link>
            </div>
          </div>


          <div className="col-lg-4 col-md-6 col-12">
            <div className="indImg">
              <img loading="lazy" decoding="async" src="https://www.raspoly.com/image/tarpaulins.png" alt="Tarpaulins and Lumber wraps" />
              <Link href='tarpauline'><h4>Tarpaulins and Lumber wraps</h4></Link>
            </div>
          </div>


          <div className="col-lg-4 col-md-6 col-12">
            <div className="indImg">
              <img loading="lazy" decoding="async" src="https://www.raspoly.com/image/leno.png" alt="Leno bags" />
              <Link href='/leno'><h4>Leno bags</h4></Link>
            </div>
          </div>


          <div className="col-lg-4 col-md-6 col-12">
            <div className="indImg">
              <img loading="lazy" decoding="async" src="https://www.raspoly.com/image/color.png" alt="Colour and Pigments" />
              <Link href='ink-reducers'><h4>Colour and Pigments</h4></Link>
            </div>
          </div>


          <div className="col-lg-4 col-md-6 col-12">
            <div className="indImg">
              <img loading="lazy" decoding="async" src="https://www.raspoly.com/image/Masterbatches.jpg" alt="Masterbatches" />
              <Link href='masterbatch'><h4>Masterbatches</h4></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
