"use client";

import CountUp from "react-countup";
import Image from "next/image";
import Link from "next/link";


export default function Activities_Section() {
  return (
    <>
        <section className="activities-style1 activities-style1--style2">
            <div className="activities-style1__shape">
                <Image src="/assets/images/shapes/activities-v1__shape1.png" alt="Shape" width={768} height={981} priority />
            </div>
            <div className="container">
                <div className="row">
                    <div className="col-xl-6 col-lg-6">
                        <div className="activities-style1__left">
                            <div className="activities-style1__left-big-title">
                                <h2>Activities</h2>
                            </div>
                            <div className="activities-style1__left-border"></div>
                            <div className="activities-style1__left-fact">
                                <div className="activities-style1__left-fact-bg"
                                    style={{ backgroundImage: "url(/assets/images/backgrounds/activities-v1-fact__bg.png)" }}>
                                </div>
                                <div className="activities-style1__left-fact-inner">
                                    <div className="activities-style1__left-fact-title">
                                        <h4>Energy <br />from solar</h4>
                                    </div>
                                    <div className="activities-style1__left-fact-shape">
                                        <Image src="/assets/images/shapes/activities-v1-fact__shape1.png" alt="Shape" width={110} height={12} priority />
                                    </div>
                                    <div className="activities-style1__left-fact-count">
                                        <h2 className="odometer"><CountUp end={80} duration={2.5} /></h2>
                                        <span className="percent">%</span>
                                    </div>
                                </div>
                            </div>
                            <div className="activities-style1__left-img">
                                <div className="activities-style1__left-img-inner">
                                    <Image src="/assets/images/resources/activities-v1-1.jpg" alt="Image" width={340} height={615} priority />
                                </div>
                                <div className="activities-style1__left-img-shape">
                                    <Image src="/assets/images/resources/activities-v1-2.png" alt="Image" width={440} height={276} priority />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-6 col-lg-6">
                        <div className="activities-style1__content">
                            <div className="sec-title sec-title-animation animation-style2">
                                <div className="sub-title">
                                    <div className="icon">
                                        <i className="icon-hat"></i>
                                    </div>
                                    <h4>Farm Activities</h4>
                                </div>
                                <h2 className="title-animation">Sustainable Farm Experiences</h2>
                            </div>
                            <div className="activities-style1__content-inner">
                                <ul className="row">
                                    <li className="col-xl-6 col-lg-6 col-md-6">
                                        <div className="single-activities-style1">
                                            <div className="single-activities-style1__shape"
                                                style={{ backgroundImage: "url(/assets/images/shapes/activities-v1__shape2.png)" }}>
                                            </div>
                                            <div className="single-activities-style1__content">
                                                <h3><a href="about.html">Heritage <br />Farm Tour</a></h3>
                                                <p>Growing diverse, chemical <br />free crops with sustainable <br />farming
                                                    practices.</p>
                                                <Link href="/about" className="btn-box">
                                                    <i className="icon-arrow"></i>
                                                    Read More
                                                </Link>
                                            </div>
                                            <div className="single-activities-style1__icon">
                                                <div className="single-activities-style1__icon-inner">
                                                    <i className="icon-farm-house"></i>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                    <li className="col-xl-6 col-lg-6 col-md-6">
                                        <div className="single-activities-style1">
                                            <div className="single-activities-style1__shape"
                                                style={{ backgroundImage: "url(/assets/images/shapes/activities-v1__shape2.png)" }}>
                                            </div>
                                            <div className="single-activities-style1__content">
                                                <h3><a href="about.html">Seasonal <br />Activities</a></h3>
                                                <p>Offer expertise in soil health <br />and crop optimization tech-
                                                    <br />niques globally.</p>
                                                <Link href="/about" className="btn-box">
                                                    <i className="icon-arrow"></i>
                                                    Read More
                                                </Link>
                                            </div>
                                            <div className="single-activities-style1__icon">
                                                <div className="single-activities-style1__icon-inner">
                                                    <i className="icon-harvest"></i>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}