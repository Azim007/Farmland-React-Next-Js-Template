"use client";

import CountUp from "react-countup";
import Image from "next/image";
import Link from "next/link";


export default function About_Section() {
  return (
    <>
        <section className="about-style1">
            <div className="about-style1__shape">
                <Image src="/assets/images/shapes/about-v1__shape1.png" alt="Image" width={673} height={905} priority />
            </div>
            <div className="container">
                <div className="about-style1__top">
                    <div className="row">

                        <div className="col-xl-6">
                            <div className="about-style1__top-left">
                                <div className="about-style1__top-left-img">
                                    <Image src="/assets/images/about/about-v1-1.jpg" alt="Image" width={310} height={456} priority />
                                </div>
                                <div className="about-style1__top-left-fact">
                                    <div className="about-style1__top-left-fact-bg"
                                        style={{ backgroundImage: "url(/assets/images/backgrounds/activities-v1-fact__bg.png)" }}>
                                    </div>
                                    <div className="about-style1__top-left-fact-inner">
                                        <div className="about-style1__top-left-fact-title">
                                            <h4>Harvesting <br />Since</h4>
                                        </div>
                                        <div className="about-style1__top-left-fact-shape">
                                            <Image src="/assets/images/shapes/activities-v1-fact__shape1.png" alt="Shape" width={110} height={12} priority />
                                        </div>
                                        <div className="about-style1__top-left-fact-count">
                                            <h2 className="odometer"><CountUp end={1985} duration={2.5} /></h2>
                                        </div>
                                    </div>
                                </div>
                                <div className="about-style1__top-left-inner">
                                    <div className="about-style1__top-left-inner-shape">
                                        <Image src="/assets/images/shapes/about-v1__shape2.png" alt="Shape" width={35} height={35} priority />
                                    </div>
                                    <div className="about-style1__top-left-inner-content">
                                        <div className="about-style1__top-left-inner-fact">
                                            <h2 className="odometer"><CountUp end={500} duration={1.5} /></h2>
                                        </div>
                                        <div className="about-style1__top-left-inner-icon">
                                            <i className="icon-farm"></i>
                                        </div>
                                        <div className="about-style1__top-left-inner-title">
                                            <h4>Acres of <br />Farm</h4>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-xl-6">
                            <div className="about-style1__top-right">
                                <div className="sec-title withtext sec-title-animation animation-style2">
                                    <div className="sub-title">
                                        <div className="icon">
                                            <i className="icon-hat"></i>
                                        </div>
                                        <h4>About Us</h4>
                                    </div>
                                    <h2 className="title-animation">Passion for Quality Farming</h2>
                                    <div className="text">
                                        <p>Believe that great food starts with great farming. For 40 years, our farm has
                                            been committed to sustainable, eco-friendly agriculture, ensuring that every
                                            crop we grow is fresh, natural, and full of goodness. Our dedication to
                                            quality and sustainability drives us to continually innovate and nurture the
                                            land, creating a positive impact on both the environment and the communities
                                            we serve.</p>
                                    </div>
                                </div>
                                <div className="about-style1__top-right-btn">
                                    <Link className="btn-one" href="/about">
                                        <i className="icon-arrow"></i>
                                        <span className="txt">Read More</span>
                                    </Link>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                <div className="about-style1__bottom">
                    <div className="row">
                        <div className="col-xl-4 col-lg-4">
                            <div className="about-style1__bottom-single">
                                <div className="about-style1__bottom-single-icon">
                                    <div className="about-style1__bottom-single-icon-inner">
                                        <i className="icon-smart-farm"></i>
                                    </div>
                                </div>
                                <div className="about-style1__bottom-single-text">
                                    <h4><Link href="/service-single-7-natural-carrots">Pure & Natural Farming</Link></h4>
                                    <p>Chemical-free crops.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-4 col-lg-4">
                            <div className="about-style1__bottom-award">
                                <div className="about-style1__bottom-award-shape">
                                    <Image src="/assets/images/shapes/about-v1__shape3.png" alt="Image" width={62} height={130} priority />
                                </div>
                                <div className="about-style1__bottom-award-shape2">
                                    <Image src="/assets/images/shapes/about-v1__shape5.png" alt="Image" width={62} height={130} priority />
                                </div>
                                <div className="about-style1__bottom-award-inner">
                                    <h4>Excellence in Crop <br />Production</h4>
                                    <Image src="/assets/images/shapes/about-v1__shape4.png" alt="Image" width={230} height={12} priority />
                                    <h5>award by yalp in 2024</h5>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-4 col-lg-4">
                            <div className="about-style1__bottom-single">
                                <div className="about-style1__bottom-single-icon">
                                    <div className="about-style1__bottom-single-icon-inner">
                                        <i className="icon-eco-friendly"></i>
                                    </div>
                                </div>
                                <div className="about-style1__bottom-single-text">
                                    <h4><Link href="/service-single-3-livestock">Sustainable & <br />Eco-Friendly</Link>
                                    </h4>
                                    <p>Nature-first agriculture.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}