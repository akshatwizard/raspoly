import React from "react";
import CertImg from "@/components/CertImg/CertImg";
import { pageMetadata } from "@/config/seo";
export function generateMetadata({ params }) {
  return pageMetadata(params, "/certification");
}


export default function page() {
  return (
    <section className="sectionContainer">
      <div className="container">
        <div className="row row-gap-5">
          <div className="section-title-wrap without-tab">
            <h1 className="section-title mb-3">Certificate's</h1>
          </div>
          <div className="col-lg-4 col-md-6 col-6">
            <div className="border rounded p-3 asd">
              <CertImg src="/assets/images/certificate/01.jpg" alt="ISO 9001" />
              <p className="w-100 text-center mt-3 fs-5">ISO 9001</p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 col-6">
            <div className="border rounded p-3 asd">
              <CertImg src="/assets/images/certificate/02.jpg" alt="ISO 14001" />
              <p className="w-100 text-center mt-3 fs-5">ISO 14001</p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 col-6">
            <div className="border rounded p-3 asd">
              <CertImg src="/assets/images/certificate/03.jpg" alt="ISO 22000" />
              <p className="w-100 text-center mt-3 fs-5">ISO 22000</p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 col-6">
            <div className="border rounded p-3 asd">
              <CertImg src="/assets/images/certificate/export.jpg" alt="One Star Export House" />
              <p className="w-100 text-center mt-3 fs-5">One Star Export House</p>
            </div>
          </div>

          <div className="col-lg-4 col-md-6 col-6 ">
            <div className="border rounded p-3 asd">
              <CertImg src="/assets/images/certificate/AEO.jpg" alt="AEO Certificate" />
              <p className="w-100 text-center mt-3 fs-5">AEO Certificate</p>
            </div>
          </div>
                {/*
          <div className="col-lg-4 col-md-6 col-6 ">
            <div className="border rounded p-3 asd">
              <CertImg src="/assets/images/certificate/replast-100.jpg" alt="100% Replast Certificate" />
              <p className="w-100 text-center mt-3 fs-5">100% Replast Certificate</p>
            </div>
          </div>
          */}
          <div className="col-lg-4 col-md-6 col-6 ">
            <div className="border rounded p-3 asd">
              <CertImg src="/assets/images/certificate/zed-gold.jpeg" alt="ZED Gold Certificate" />
              <p className="w-100 text-center mt-3 fs-5">ZED Gold</p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 col-6 ">
            <div className="border rounded p-3 asd">
              <CertImg src="/assets/images/certificate/IFIBCA-Certficate-2023-24.jpg" alt="IFIBCA Certficate 2023-24" />
              <p className="w-100 text-center mt-3 fs-5">IFIBCA Certficate 2023-24</p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 col-6 ">
            <div className="border rounded p-3 asd">
              <CertImg src="/assets/images/certificate/new.JPG" alt="Certificate of Recognition" />
              <p className="w-100 text-center mt-3 fs-5">Certificate of Recognition</p>
            </div>
          </div>
        </div>

        <div className="row row-gap-5 mt-5">
          <div className="section-title-wrap without-tab">
            <h2 className="section-title mb-3">Awards</h2>
          </div>
          <div className="col-lg-4 col-md-6 col-6">
            <div className="border rounded p-3 asd">
              <CertImg src="/assets/images/certificate/Niryat-Bandhu-Award.jpg" alt="Niryat Bandhu Award" />
              <p className="w-100 text-center mt-3 fs-5">Niryat Bandhu Award</p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 col-6">
            <div className="border rounded p-3 asd">
              <CertImg src="/assets/images/certificate/State-Export-Award.jpg" alt="State Export Award" />
              <p className="w-100 text-center mt-3 fs-5">State Export Award</p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 col-6">
            <div className="border rounded p-3 asd">
              <CertImg src="/assets/images/certificate/PlastVision.jpg" alt="PlastVision" />
              <p className="w-100 text-center mt-3 fs-5">PlastVision</p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 col-6">
            <div className="border rounded p-3 asd">
              <CertImg src="/assets/images/certificate/Certificate-of-Appreciation.jpg" alt="Certificate of Appreciation" />
              <p className="w-100 text-center mt-3 fs-5">Certificate of Appreciation</p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 col-6">
            <div className="border rounded p-3 asd">
              <CertImg src="/assets/images/certificate/MSME-Forum.jpg" alt="MSME Forum" />
              <p className="w-100 text-center mt-3 fs-5">MSME Forum</p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 col-6">
            <div className="border rounded p-3 asd">
              <CertImg src="/assets/images/certificate/Export-Promotion-Bureau.jpg" alt="Export Promotion Bureau" />
              <p className="w-100 text-center mt-3 fs-5">Export Promotion Bureau</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
