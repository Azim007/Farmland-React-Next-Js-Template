"use client";

import CountUp from "react-countup";


export default function Counter_Section() {
  return (
    <>
        <section className="fact-counter-style2">
            <div className="container">
                <div className="fact-counter-style2__inner">
                    <div className="fact-counter-style2__pattren"
                        style={{ backgroundImage: "url(/assets/images/pattern/thm-pattern1.png)" }}>
                    </div>
                    <ul className="row">


                        <li className="col-xl-4 col-lg-4">
                            <div className="single-fact-counter-style2">
                                <div className="single-fact-counter-style2__icon">
                                    <span className="icon-tractor"><span className="path1"></span><span
                                            className="path2"></span><span className="path3"></span><span
                                            className="path4"></span><span className="path5"></span><span
                                            className="path6"></span><span className="path7"></span></span>
                                </div>
                                <div className="single-fact-counter-style2__title">
                                    <h3>Crops Harvested</h3>
                                </div>
                                <div className="single-fact-counter-style2__count">
                                    <h2 className="odometer">1.<CountUp end={2} duration={2.5} /></h2>
                                    <span className="last">m</span>
                                </div>
                            </div>
                        </li>
                        
                        <li className="col-xl-4 col-lg-4">
                            <div className="single-fact-counter-style2">
                                <div className="single-fact-counter-style2__icon">
                                    <span className="icon-organic-food"><span className="path1"></span><span
                                            className="path2"></span><span className="path3"></span></span>
                                </div>
                                <div className="single-fact-counter-style2__title">
                                    <h3>Organic Crops Grown</h3>
                                </div>
                                <div className="single-fact-counter-style2__count">
                                    <h2 className="odometer"><CountUp end={35} duration={2.5} /></h2>
                                    <span className="last">+</span>
                                </div>
                            </div>
                        </li>
                        
                        <li className="col-xl-4 col-lg-4">
                            <div className="single-fact-counter-style2">
                                <div className="single-fact-counter-style2__icon">
                                    <span className="icon-cow"><span className="path1"></span><span className="path2"></span><span
                                            className="path3"></span><span className="path4"></span><span
                                            className="path5"></span><span className="path6"></span></span>
                                </div>
                                <div className="single-fact-counter-style2__title">
                                    <h3>Livestock Raised</h3>
                                </div>
                                <div className="single-fact-counter-style2__count">
                                    <h2 className="odometer"><CountUp end={50} duration={2.5} /></h2>
                                    <span className="last">+</span>
                                </div>
                            </div>
                        </li>

                    </ul>

                </div>
            </div>
        </section>
    </>
  )
}