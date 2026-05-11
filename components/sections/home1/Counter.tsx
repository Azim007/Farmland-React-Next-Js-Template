"use client";

import CountUp from "react-countup";
import VideoModal from "@/components/elements/VideoPopup";
import RoundTextScript from "@/components/elements/CircleText";


export default function Counter_Section() {
  return (
    <>
        <section className="fact-counter-style1">
            <RoundTextScript />
            <div className="fact-counter-style1__bg"
                style={{ backgroundImage: "url(/assets/images/backgrounds/fact-counter-v1__bg.jpg)" }}>
            </div>
            <div className="container">

                <div className="fact-counter-style1__content">
                    <div className="fact-counter-style1__content-text sec-title-animation animation-style2">
                        <span>Step into our world</span>
                        <h2 className="title-animation">Experience Our Farm <br />in Action</h2>
                    </div>
                    <div className="fact-counter-style1__content-round">
                        <div className="fact-counter-style1__content-round-text">
                            Discover Our Harvest Journey! .
                        </div>
                        <div className="fact-counter-style1__content-video">
                            <VideoModal/>
                        </div>
                    </div>
                </div>

                <ul className="row">
                    
                    <li className="col-xl-4 col-lg-4 col-md-6">
                        <div className="single-fact-counter-style1">
                            <div className="single-fact-counter-style1__pattren"
                                style={{ backgroundImage: "url(/assets/images/pattern/thm-pattern1.png)" }}>
                            </div>
                            <div className="single-fact-counter-style1__icon">
                                <span className="icon-tractor"><span className="path1"></span><span className="path2"></span><span
                                        className="path3"></span><span className="path4"></span><span className="path5"></span><span
                                        className="path6"></span><span className="path7"></span></span>
                            </div>
                            <div className="single-fact-counter-style1__title">
                                <h3>Crops Harvested</h3>
                            </div>
                            <div className="single-fact-counter-style1__count">
                                <h2 className="odometer">1.<CountUp end={2} duration={2.5} /></h2>
                                <span className="last">m</span>
                            </div>
                        </div>
                    </li>
                    
                    <li className="col-xl-4 col-lg-4 col-md-6">
                        <div className="single-fact-counter-style1 white">
                            <div className="single-fact-counter-style1__pattren"
                                style={{ backgroundImage: "url(/assets/images/pattern/thm-pattern1.png)" }}>
                            </div>
                            <div className="single-fact-counter-style1__icon">
                                <span className="icon-organic-food"><span className="path1"></span><span
                                        className="path2"></span><span className="path3"></span></span>
                            </div>
                            <div className="single-fact-counter-style1__title">
                                <h3>Organic Crops Grown</h3>
                            </div>
                            <div className="single-fact-counter-style1__count">
                                <h2 className="odometer"><CountUp end={35} duration={2.5} /></h2>
                                <span className="last">+</span>
                            </div>
                        </div>
                    </li>
                    
                    <li className="col-xl-4 col-lg-4 col-md-6">
                        <div className="single-fact-counter-style1">
                            <div className="single-fact-counter-style1__pattren"
                                style={{ backgroundImage: "url(/assets/images/pattern/thm-pattern1.png)" }}>
                            </div>
                            <div className="single-fact-counter-style1__icon">
                                <span className="icon-cow"><span className="path1"></span><span className="path2"></span><span
                                        className="path3"></span><span className="path4"></span><span className="path5"></span><span
                                        className="path6"></span></span>
                            </div>
                            <div className="single-fact-counter-style1__title">
                                <h3>Livestock Raised</h3>
                            </div>
                            <div className="single-fact-counter-style1__count">
                                <h2 className="odometer"><CountUp end={50} duration={2.5} /></h2>
                                <span className="last">+</span>
                            </div>
                        </div>
                    </li>
                    
                    <li className="col-xl-4 col-lg-4 col-md-6">
                        <div className="single-fact-counter-style1 white">
                            <div className="single-fact-counter-style1__pattren"
                                style={{ backgroundImage: "url(/assets/images/pattern/thm-pattern1.png)" }}>
                            </div>
                            <div className="single-fact-counter-style1__icon">
                                <span className="icon-feeding"><span className="path1"></span><span className="path2"></span><span
                                        className="path3"></span></span>
                            </div>
                            <div className="single-fact-counter-style1__title">
                                <h3>Sustainable Practices</h3>
                            </div>
                            <div className="single-fact-counter-style1__count">
                                <h2 className="odometer"><CountUp end={100} duration={2.5} /></h2>
                                <span className="last">%</span>
                            </div>
                        </div>
                    </li>
                    
                    <li className="col-xl-4 col-lg-4 col-md-6">
                        <div className="single-fact-counter-style1">
                            <div className="single-fact-counter-style1__pattren"
                                style={{ backgroundImage: "url(/assets/images/pattern/thm-pattern1.png)" }}>
                            </div>
                            <div className="single-fact-counter-style1__icon">
                                <span className="icon-farmer-1"><span className="path1"></span><span
                                        className="path2"></span></span>
                            </div>
                            <div className="single-fact-counter-style1__title">
                                <h3>Agronomists on Staff</h3>
                            </div>
                            <div className="single-fact-counter-style1__count">
                                <h2 className="odometer"><CountUp end={14} duration={2.5} /></h2>
                                <span className="last">+</span>
                            </div>
                        </div>
                    </li>
                    
                    <li className="col-xl-4 col-lg-4 col-md-6">
                        <div className="single-fact-counter-style1 white">
                            <div className="single-fact-counter-style1__pattren"
                                style={{ backgroundImage: "url(/assets/images/pattern/thm-pattern1.png)" }}>
                            </div>
                            <div className="single-fact-counter-style1__icon">
                                <span className="icon-tree"><span className="path1"></span><span className="path2"></span></span>
                            </div>
                            <div className="single-fact-counter-style1__title">
                                <h3>Prestigious Awards</h3>
                            </div>
                            <div className="single-fact-counter-style1__count">
                                <h2 className="odometer">1.<CountUp end={2} duration={2.5} /></h2>
                                <span className="last">+</span>
                            </div>
                        </div>
                    </li>

                </ul>
            </div>
        </section>
    </>
  )
}