"use client";
import Link from "next/link";
import React, { useCallback, useState } from "react";
import MobileNav from "./MobileNav";
import { DEFAULT_BRAND } from "@/config/brands";

export default function Header({ brand = DEFAULT_BRAND }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const openMenu = () => setMenuOpen(true);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <header className="main-header-area">
      <div className="header-middle py-3">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <div className="header-middle-wrap position-relative">
                <Link href="/" className="header-logo">
                  {brand.logo && (
                    <img
                      src={brand.logo}
                      className="logoImage"
                      alt={`${brand.name} logo`}
                    />
                  )}
                  <p className="logoName">
                    {brand.name}
                    <br />
                    <span className="line"></span>
                    <span>{brand.tagline}</span>
                    <br />
                    <span>{brand.since}</span>
                  </p>
                </Link>

                <div className="header-right">
                  <ul>
                    <li></li>
                    <li>
                      <div className="main-menu position-relative">
                        <nav className="main-nav">
                          <ul className="upper-nav">
                            <li className="drop-holder d-none d-lg-block">
                              <Link href="/">Home</Link>
                            </li>
                            <li className="d-none d-lg-block drop-holder">
                              <Link href="">About Us</Link>
                              <ul className="drop-menu">
                                <li>
                                  <Link href="about-us">Who We Are</Link>
                                </li>
                                <li>
                                  <Link href="">What We Do</Link>
                                </li>
                                <li>
                                  <Link href="">Why Us</Link>
                                </li>
                                <li>
                                  <Link href="">Our Vision</Link>
                                </li>
                                <li>
                                  <Link href="">Our Mission</Link>
                                </li>
                                <li>
                                  <Link href="product-policy">
                                    Our Policies
                                  </Link>
                                </li>
                              </ul>
                            </li>

                            <li>
                              <Link
                                href="sustanibility"
                                className="d-none d-lg-block"
                              >
                                Sustainability
                              </Link>
                            </li>
                            <li>
                              <Link href="csr" className="d-none d-lg-block">
                                CSR
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="certification"
                                className="d-none d-lg-block"
                              >
                                Certification
                              </Link>
                            </li>
                            <li className="d-none d-lg-block">
                              <Link href="contact">Contact Us</Link>
                            </li>
                          </ul>
                        </nav>
                      </div>
                    </li>
                    {/* <li className="d-none d-lg-block">
                      <Link href="#">
                        <lord-icon
                          src="https://cdn.lordicon.com/mdyiqybm.json"
                          trigger="morph"
                          stroke="bold"
                          state="morph-circle"
                          colors="primary:#abd373,secondary:#abd373"
                          style={{ width: "40px", height: "40px" }}
                        ></lord-icon>
                      </Link>
                    </li>
                    <li className="d-none d-lg-block">
                      <Link href="#">
                        <lord-icon
                          src="https://cdn.lordicon.com/iqagrlso.json"
                          trigger="hover"
                          stroke="bold"
                          state="hover-roll"
                          colors="primary:#abd373,secondary:#abd373"
                          style={{ width: "40px", height: "40px" }}
                        ></lord-icon>
                      </Link>
                    </li>
                    <li className="d-none d-lg-block">
                      <Link href="#">
                        <lord-icon
                          src="https://cdn.lordicon.com/gewhxiwb.json"
                          trigger="morph"
                          stroke="bold"
                          state="morph-logotype"
                          colors="primary:#abd373,secondary:#abd373"
                          style={{ width: "40px", height: "40px" }}
                        ></lord-icon>
                      </Link>
                    </li> */}
                    <li className="mobile-menu_wrap d-block d-lg-none">
                      <button
                        type="button"
                        className="mnav-btn"
                        onClick={openMenu}
                        aria-label="Open menu"
                        aria-controls="mobileNav"
                        aria-expanded={menuOpen}
                      >
                        <span></span>
                        <span></span>
                        <span></span>
                      </button>
                    </li>
                  </ul>
                  <div className="icon-i">
                    <li className="d-none d-lg-block">
                      <Link href="https://www.linkedin.com/company/ras-polytex-private-limited/posts/?feedView=all">
                        <lord-icon
                          src="https://cdn.lordicon.com/mdyiqybm.json"
                          trigger="morph"
                          stroke="bold"
                          state="morph-circle"
                          colors="primary:#ffffff,secondary:#ffffff"
                          style={{ width: "30px", height: "30px" }}
                        ></lord-icon>
                      </Link>
                    </li>
                    <li className="d-none d-lg-block">
                      <Link href="https://wa.me/+919236992823?text=">
                        <lord-icon
                          src="https://cdn.lordicon.com/cywksamr.json"
                          trigger="morph"
                          state="morph-circle"
                          style={{ width: "30px", height: "30px" }}
                          colors="primary:#ffffff,secondary:#ffffff"
                        ></lord-icon>
                      </Link>
                    </li>
                    <li className="d-none d-lg-block">
                      <Link href="https://www.youtube.com/channel/UCsupekTL8hixCx72qs2Ay7g">
                        <lord-icon
                          src="https://cdn.lordicon.com/gewhxiwb.json"
                          trigger="morph"
                          stroke="bold"
                          state="morph-logotype"
                          colors="primary:#ffffff,secondary:#ffffff"
                          style={{ width: "30px", height: "30px" }}
                        ></lord-icon>
                      </Link>
                    </li>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="header-bottom d-none d-lg-block mb-3">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="main-menu position-relative">
                <nav className="main-nav">
                  <ul>
                    <li className="megamenu-holder">
                      <Link href="/">Big Bags/FIBC</Link>
                      <ul className="drop-menu megamenu">
                        <li>
                          <ul>
                            <li>
                              <Link href="fibc">FIBC</Link>
                            </li>
                            <li>
                              <Link href="u-panel-bags">U Panel Bags</Link>
                            </li>
                            <li>
                              <Link href="four-panel-bags">
                                Four Panel Bags
                              </Link>
                            </li>
                            <li>
                              <Link href="circular-bags">
                                Circular/Tubular Bags
                              </Link>
                            </li>
                            <li>
                              <Link href="conical-bags">Conical Bags</Link>
                            </li>
                            <li>
                              <Link href="tunnel-bags">Tunnel Bags</Link>
                            </li>
                            <li>
                              <Link href="baffle-bags">Baffle Bags</Link>
                            </li>
                            <li>
                              <Link href="ventilated-bags">
                                Ventilated Bags
                              </Link>
                            </li>
                            <li>
                              <Link href="loop-bags">One/Two Loop Bags</Link>
                            </li>
                            <li>
                              <Link href="food-grade-bags">
                                Food Grade Bags
                              </Link>
                            </li>
                            <li>
                              <Link href="types-bags">
                                Types - B , C and D Bags
                              </Link>
                            </li>
                            <li>
                              <Link href="flexi-bags">Flexi Tanks</Link>
                            </li>
                            <li>
                              <Link href="un-bags">UN certified Bags</Link>
                            </li>
                          </ul>
                        </li>
                      </ul>
                    </li>
                    <li className="drop-holder">
                      <Link href="#">Small Bags/PPWB</Link>
                      <ul className="drop-menu">
                        {/* <li>
                          <Link href="webbings-handles">
                            Webbings &amp; Handles
                          </Link>
                        </li> */}
                        <li>
                          <Link href="ppws">PP Woven Bags</Link>
                        </li>
                        <li>
                          <Link href="adstar">Block Bottom bags</Link>
                        </li>
                        <li>
                          <Link href="leno">Leno bags</Link>
                        </li>

                        <li>
                          <Link href="bopp">BOPP Printed Bags</Link>
                        </li>

                        <li>
                          <Link href="pinch">Pinch Bottom Bags</Link>
                        </li>

                        <li>
                          <Link href="dunnage-bags">Dunnage Bags</Link>
                        </li>
                        <li>
                          <Link href="laminated-unlaminated">
                            Laminated Bags
                          </Link>
                        </li>
                        <li>
                          <Link href="shopping-bags">Shopping Bags</Link>
                        </li>

                        <li>
                          <Link href="cargo-bags">Cargo Bags</Link>
                        </li>
                        <li>
                          <Link href="garden-bags">Garden bags</Link>
                        </li>
                        <li>
                          <Link href="insect-bags">Insect Repellent Bags</Link>
                        </li>
                        <li>
                          <Link href="flame-bags">Flame Retardant Bags</Link>
                        </li>
                        <li>
                          <Link href="asbestos-bags">Asbestos Bags</Link>
                        </li>
                      </ul>
                    </li>

                    <li className="drop-holder">
                      <Link href="#">
                        {/* <span style={{ textTransform: "lowercase" }}>r</span>PP
                        Bags */}
                        Recycled PP Bags
                      </Link>
                      <ul className="drop-menu">
                        <li>
                          <Link href="recycle-bags">100% Recycled PP Bags</Link>
                        </li>
                      </ul>
                    </li>
                    <li>
                      <Link href="/ppwr-compliance-bags">
                        {" "}
                        {/* <img
                          src="assets/images/ioc.png"
                          alt=""
                          style={{ width: "48px" }}
                        /> */}
                        PPWR Compliance Bags
                      </Link>
                    </li>
                    <li>
                      <Link href="pp-fabric">PP Fabrics</Link>
                    </li>

                    <li className="drop-holder">
                      <Link href="#">Technical Textiles</Link>
                      <ul className="drop-menu">
                        <li>
                          <Link href="geotextiles">Geotextiles</Link>
                        </li>
                        <li>
                          <Link href="pondlinear">Pond Liners</Link>
                        </li>
                        <li>
                          <Link href="roofunderlayment">Roof Underlayment</Link>
                        </li>
                        <li>
                          <Link href="lumber-wrap">Lumber Wrap</Link>
                        </li>
                        <li>
                          <Link href="tarpauline">Tarpaulins</Link>
                        </li>
                      </ul>
                    </li>

                    <li>
                      <Link href="multifilament-yarn">MF Yarn</Link>
                    </li>

                    <li className="drop-holder">
                      <Link href="#">INK/Masterbatch</Link>
                      <ul className="drop-menu">
                        <li>
                          <Link href="ink-reducers">Ink and reducers</Link>
                        </li>
                        <li>
                          <Link href="masterbatch">Masterbatch</Link>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="header-sticky py-2 py-lg-0">
        <div className="container">
          <div className="header-nav position-relative">
            <div className="row align-items-center">
              <div className="col-lg-1 col-6">
                <Link href="/" className="header-logo">
                  {brand.logo && (
                    <img
                      src={brand.logo}
                      className="stickylogoImage"
                      alt={`${brand.name} logo`}
                    />
                  )}
                  <div className="company-name">
                    <p className="logoName">
                      {brand.name}
                      <br />
                      <span className="line"></span>
                      <span>{brand.tagline}</span>
                      <br />
                      <span>{brand.since}</span>
                    </p>
                  </div>
                </Link>
              </div>
              <div className="col-6 d-flex justify-content-end d-lg-none">
                <button
                  type="button"
                  className="mnav-btn"
                  onClick={openMenu}
                  aria-label="Open menu"
                  aria-controls="mobileNav"
                >
                  <span></span>
                  <span></span>
                  <span></span>
                </button>
              </div>
              <div className="col-lg-11 d-none d-lg-block">
                <div className="main-menu">
                  <nav className="main-nav">
                    <ul className="stick stickyUL" style={{ gap: "20px" }}>
                      <li className="megamenu-holder">
                        <Link href="/">Big Bags/FIBC</Link>
                        <ul className="drop-menu megamenu">
                          <li>
                            <ul>
                              <li>
                                <Link href="fibc">FIBC</Link>
                              </li>
                              <li>
                                <Link href="u-panel-bags">U Panel Bags</Link>
                              </li>
                              <li>
                                <Link href="four-panel-bags">
                                  Four Panel Bags
                                </Link>
                              </li>
                              <li>
                                <Link href="circular-bags">
                                  Circular/Tubular Bags
                                </Link>
                              </li>
                              <li>
                                <Link href="conical-bags">Conical Bags</Link>
                              </li>
                              <li>
                                <Link href="tunnel-bags">Tunnel Bags</Link>
                              </li>
                              <li>
                                <Link href="baffle-bags">Baffle Bags</Link>
                              </li>
                              <li>
                                <Link href="ventilated-bags">
                                  Ventilated Bags
                                </Link>
                              </li>
                              <li>
                                <Link href="loop-bags">One/Two Loop Bags</Link>
                              </li>
                              <li>
                                <Link href="food-grade-bags">
                                  Food Grade Bags
                                </Link>
                              </li>
                              <li>
                                <Link href="types-bags">
                                  Types - B , C and D Bags
                                </Link>
                              </li>
                              <li>
                                <Link href="flexi-bags">Flexi Tanks</Link>
                              </li>
                              <li>
                                <Link href="un-bags">UN certified Bags</Link>
                              </li>
                            </ul>
                          </li>
                        </ul>
                      </li>
                      <li className="drop-holder">
                        <Link href="#">Small Bags/PPWB</Link>
                        <ul className="drop-menu">
                          {/* <li>
                            <Link href="webbings-handles">
                              Webbings &amp; Handles
                            </Link>
                          </li> */}
                          <li>
                            <Link href="ppws">PP Woven Bags</Link>
                          </li>
                          <li>
                            <Link href="adstar">Block Bottom bags</Link>
                          </li>
                          <li>
                            <Link href="leno">Leno bags</Link>
                          </li>

                          <li>
                            <Link href="bopp">BOPP Printed Bags</Link>
                          </li>

                          <li>
                            <Link href="pinch">Pinch Bottom Bags</Link>
                          </li>

                          <li>
                            <Link href="dunnage-bags">Dunnage Bags</Link>
                          </li>
                          <li>
                            <Link href="laminated-unlaminated">
                              Laminated Bags
                            </Link>
                          </li>
                          <li>
                            <Link href="shopping-bags">Shopping Bags</Link>
                          </li>

                          <li>
                            <Link href="cargo-bags">Cargo Bags</Link>
                          </li>
                          <li>
                            <Link href="garden-bags">Garden bags</Link>
                          </li>
                          <li>
                            <Link href="insect-bags">
                              Insect Repellent Bags
                            </Link>
                          </li>
                          <li>
                            <Link href="flame-bags">Flame Retardant Bags</Link>
                          </li>
                          <li>
                            <Link href="asbestos-bags">Asbestos Bags</Link>
                          </li>
                        </ul>
                      </li>

                      <li className="drop-holder">
                        <Link href="#">
                          {/* <span style={{ textTransform: "lowercase" }}>r</span>
                          PP Bags */}
                          Recycled PP Bags
                        </Link>
                        <ul className="drop-menu">
                          <li>
                            <Link href="recycle-bags">
                              100% Recycled PP Bags
                            </Link>
                          </li>
                        </ul>
                      </li>

                      <li>
                        <Link href="/ppwr-compliance-bags">
                          {" "}
                          {/* <img
                            src="assets/images/ioc.png"
                            alt=""
                            style={{ width: "48px" }}
                          /> */}
                          PPWR Compliance Bags
                        </Link>
                      </li>

                      <li>
                        <Link href="pp-fabric">PP Fabrics</Link>
                      </li>

                      <li className="drop-holder">
                        <Link href="">Technical Textiles</Link>
                        <ul className="drop-menu">
                          <li>
                            <Link href="geotextiles">Geotextiles</Link>
                          </li>
                          <li>
                            <Link href="pondlinear">Pond Liners</Link>
                          </li>
                          <li>
                            <Link href="roofunderlayment">
                              Roof Underlayment
                            </Link>
                          </li>
                          <li>
                            <Link href="lumber-wrap">Lamber Wrap</Link>
                          </li>
                          <li>
                            <Link href="tarpauline">Tarpaulins</Link>
                          </li>
                        </ul>
                      </li>

                      <li>
                        <Link href="multifilament-yarn">MF Yarn</Link>
                      </li>

                      <li className="drop-holder">
                        <Link href="#">INK/Masterbatch</Link>
                        <ul className="drop-menu">
                          <li>
                            <Link href="ink-reducers">Ink and reducers</Link>
                          </li>
                          <li>
                            <Link href="masterbatch">Masterbatch</Link>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>

              <div className="col-lg-1 col-6">
                <div className="header-right">
                  <ul>
                    <li></li>
                    <li className="mobile-menu_wrap d-block d-lg-none">
                      <button
                        type="button"
                        className="mnav-btn"
                        onClick={openMenu}
                        aria-label="Open menu"
                        aria-controls="mobileNav"
                        aria-expanded={menuOpen}
                      >
                        <span></span>
                        <span></span>
                        <span></span>
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <MobileNav open={menuOpen} onClose={closeMenu} brand={brand} />

      <div
        className="modal fade"
        id="exampleModal"
        tabindex="-1"
        aria-labelledby="exampleModal"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-fullscreen">
          <div className="modal-content modal-bg-dark">
            <div className="modal-header">
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
                data-tippy="Close"
                data-tippy-inertia="true"
                data-tippy-animation="shift-away"
                data-tippy-delay="50"
                data-tippy-arrow="true"
                data-tippy-theme="sharpborder"
              ></button>
            </div>
            <div className="modal-body">
              <div className="modal-search">
                <span className="searchbox-info">
                  Start typing and press Enter to search or ESC to close
                </span>
                <form action="#" className="hm-searchbox">
                  <input
                    type="text"
                    name="Search..."
                    value="Search..."
                    onblur="if(this.value==''){this.value='Search...'}"
                    onfocus="if(this.value=='Search...'){this.value=''}"
                    autocomplete="off"
                  />
                  <button
                    className="search-btn"
                    type="submit"
                    aria-label="searchbtn"
                  >
                    <i className="pe-7s-search"></i>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="global-overlay"></div>
    </header>
  );
}
