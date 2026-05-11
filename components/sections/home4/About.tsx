"use client";

import CountUp from "react-countup";
import Image from "next/image";
import Link from "next/link";
import VideoModal from "@/components/elements/VideoPopup";


export default function About_Section() {
  return (
    <>
        <section className="about-style4">
            <div className="about-style4__bg" style={{ backgroundImage: "url(/assets/images/backgrounds/about-v4__bg.png)" }}>
            </div>
            <div className="about-style4__shape">
                <Image src="/assets/images/shapes/about-v4__shape2.png" alt="Shape" width={374} height={612} priority />
            </div>
            <div className="container">
                <div className="row">
                    <div className="col-xl-6">
                        <div className="about-style4__left">
                            <div className="about-style4__img-box">
                                <div className="about-style4__img-box-shape">
                                    <Image src="/assets/images/shapes/about-v4__shape1.png" alt="Shape" width={550} height={510} priority />
                                </div>
                                <div className="about-style4__img">
                                    <Image src="/assets/images/resources/about-style4-img-1-1.png" alt="Image" width={781} height={815} priority />
                                </div>
                                <div className="about-style4__top-left-fact">
                                    <div className="about-style4__top-left-fact-bg"
                                        style={{ backgroundImage: "url(/assets/images/backgrounds/activities-v1-fact__bg.png)" }}>
                                    </div>
                                    <div className="about-style4__top-left-fact-inner">
                                        <div className="about-style1__top-left-fact-title">
                                            <h4>Harvesting <br />Since</h4>
                                        </div>
                                        <div className="about-style4__top-left-fact-shape">
                                            <Image src="/assets/images/shapes/activities-v1-fact__shape1.png" alt="Shape" width={110} height={12} priority />
                                        </div>
                                        <div className="about-style4__top-left-fact-count">
                                            <h2 className="odometer"><CountUp end={1985} duration={2.5} /></h2>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-6">
                        <div className="about-style4__right">
                            <div className="sec-title sec-title-animation animation-style2">
                                <div className="sub-title">
                                    <div className="icon">
                                        <i className="icon-hat"></i>
                                    </div>
                                    <h4>About Us</h4>
                                </div>
                                <h2 className="title-animation">Passion for Quality Farming</h2>
                            </div>
                            <p className="about-style4__text">Believe that great food starts with great farming. For 40
                                years, our farm has been committed to sustainable, eco-friendly agriculture, ensuring
                                that every crop we grow is fresh.</p>
                            <div className="about-style4__points-box">
                                <h5 className="about-style4__points-title">Commitment</h5>
                                <p className="about-style4__points-text">The wise man therefore always all <br />
                                    holds in these matters.</p>
                                <ul className="about-style4__points">
                                    <li>
                                        <div className="icon">
                                            <span className="icon-wheat"></span>
                                        </div>
                                        <div className="text">
                                            <p>Eco-friendly farming for a <br /> better future.</p>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="icon">
                                            <span className="icon-wheat"></span>
                                        </div>
                                        <div className="text">
                                            <p>Ethical care for healthy <br /> livestock.</p>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="icon">
                                            <span className="icon-wheat"></span>
                                        </div>
                                        <div className="text">
                                            <p>Direct from our farm to you, <br /> always fresh.</p>
                                        </div>
                                    </li>
                                </ul>
                                <div className="about-style4__crops-harvested-box">
                                    <div className="about-style4__crops-harvested-shape"
                                        style={{ backgroundImage: "url(/assets/images/shapes/about-style4-crops-harvested-shape-1.png)" }}>
                                    </div>
                                    <div className="about-style4__crops-harvested-icon">
                                        <span className="icon-tractor"><span className="path1"></span><span
                                                className="path2"></span><span className="path3"></span><span
                                                className="path4"></span><span className="path5"></span><span
                                                className="path6"></span><span className="path7"></span></span>
                                    </div>
                                    <div className="about-style4__crops-harvested-text">
                                        <h5>Crops Harvested</h5>
                                    </div>
                                    <div className="about-style4__crops-harvested-count">
                                        <h2 className="odometer">1.<CountUp end={2} duration={2.5} /></h2>
                                        <span className="last">m</span>
                                    </div>
                                </div>
                            </div>
                            <div className="about-style4__btn-and-video">
                                <div className="btn-box">
                                    <Link className="btn-one" href="/about">
                                        <i className="icon-arrow"></i>
                                        <span className="txt">More About Us</span>
                                    </Link>
                                </div>
                                <div className="about-style4__video-box">
                                    <VideoModal/>
                                    <p className="about-style4__video-title">Our Farm, Our <br /> Story.</p>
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