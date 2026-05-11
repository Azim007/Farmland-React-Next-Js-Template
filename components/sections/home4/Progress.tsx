"use client";

import CountUp from "react-countup";


export default function Progress_Section() {
  return (
    <>
        <section className="production-progress">
            <div className="production-progress__bg"
                style={{ backgroundImage: "url(/assets/images/backgrounds/production-progress-v1__bg-2.jpg)" }}>
            </div>
            <div className="production-progress__big-title">Production<br /> Progress</div>
            <div className="container">
                <div className="production-progress__inner">
                    <div className="production-progress__round-box">
                        <div className="production-progress__round-box-bg"
                            style={{ backgroundImage: "url(/assets/images/shapes/production-progress-bg.png)" }}></div>
                        <div className="inner-title">
                            <h3>Farm<br /> Production<br /> Progress</h3>
                        </div>
                        <div className="production-progress__content">
                            <ul>
                                <li>
                                    <div className="left">
                                        <div className="odometer-counting">
                                            <h2 className="odometer"><CountUp end={75} duration={2.5} /></h2>
                                            <span>%</span>
                                        </div>
                                    </div>
                                    <div className="right">
                                        <div className="title-box">
                                            <h5>Meat Processing</h5>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="left">
                                        <div className="odometer-counting">
                                            <h2 className="odometer"><CountUp end={55} duration={2.5} /></h2>
                                            <span>%</span>
                                        </div>
                                    </div>
                                    <div className="right">
                                        <div className="title-box">
                                            <h5>Egg Collection</h5>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="left">
                                        <div className="odometer-counting">
                                            <h2 className="odometer"><CountUp end={90} duration={2.5} /></h2>
                                            <span>%</span>
                                        </div>
                                    </div>
                                    <div className="right">
                                        <div className="title-box">
                                            <h5>Mill Production</h5>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}