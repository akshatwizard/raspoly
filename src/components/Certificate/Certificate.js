import React from 'react'

export default function Certificate() {
  return (
    <section className='sectionContainer mb-5'>
      <div className="container">
      <div className="row row-gap-4">
          <div className="section-title-wrap without-tab mb-5">
            <h2 className="section-title mb-3">Certificates and Memberships</h2>
          </div>
    {/*
          <div className="col-lg-3 col-md-4 col-sm-6 col-6">
            <img loading="lazy" decoding="async" src="/assets/images/certificate/raspoly-aenor.jpeg" alt="" />
          </div>
          */}
          <div className="col-lg-3 col-md-4 col-sm-6 col-6">
            
          </div>
          <div className="col-lg-2 col-md-4 col-sm-6 col-6">
            <img loading="lazy" decoding="async" src="/assets/images/certificate/raspoly-iso9001.jpg" alt="ISO 9001 certified" />
          </div>
          <div className="col-lg-2 col-md-4 col-sm-6 col-6">
            <img loading="lazy" decoding="async" src="/assets/images/certificate/new-1.png" alt="ISO 14001 certified" />
          </div>
          <div className="col-lg-2 col-md-4 col-sm-6 col-6">
            <img loading="lazy" decoding="async" src="/assets/images/certificate/new-2.png" alt="ISO 22000:2018 certified" />
          </div>
        </div>
      </div>
    </section>
  )
}
