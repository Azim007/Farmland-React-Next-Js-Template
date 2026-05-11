import Image from "next/image";


export default function About_Section() {
  return (
    <>
        <section className="about-style3">
            <div className="about-style3__bg" style={{ backgroundImage: "url(/assets/images/backgrounds/about-v3__bg.jpg)" }}>
            </div>
            <div className="container">
                <div className="about-style3__inner">
                    <div className="about-style3__round"></div>
                    <div className="about-style3__inner-badge">
                        <Image src="/assets/images/shapes/about-v3__badge.png" alt="Badge" width={170} height={162} priority />
                    </div>
                    <div className="about-style3__content">
                        <div className="sec-title white sec-title-animation animation-style2 text-center">
                            <div className="sub-title">
                                <div className="icon">
                                    <i className="icon-hat"></i>
                                </div>
                                <h4>About Us</h4>
                            </div>
                            <h2 className="title-animation">Passion for Quality <br />Farming</h2>
                        </div>
                        <div className="about-style3__content-text">
                            <h4>We are since 1985!</h4>
                            <p>Believe that great food starts with great farming. <br />For 40 years, our farm has been
                                committed to sustainable, <br />eco-friendly agriculture, ensuring that every <br />crop we
                                grow is fresh and natural.</p>
                        </div>
                        <div className="about-style3__content-list">
                            <ul className="row">
                                <li className="col-xl-4 col-lg-4 col-md-4">
                                    <div className="about-style3__content-single">
                                        <div className="about-style3__content-single-icon">
                                            <span className="icon-check-mark"><span className="path1"></span><span
                                                    className="path2"></span><span className="path3"></span><span
                                                    className="path4"></span><span className="path5"></span><span
                                                    className="path6"></span><span className="path7"></span></span>
                                        </div>
                                        <h3>Experienced <br />Team</h3>
                                    </div>
                                </li>
                                <li className="col-xl-4 col-lg-4 col-md-4">
                                    <div className="about-style3__content-single">
                                        <div className="about-style3__content-single-icon">
                                            <span className="icon-check-mark"><span className="path1"></span><span
                                                    className="path2"></span><span className="path3"></span><span
                                                    className="path4"></span><span className="path5"></span><span
                                                    className="path6"></span><span className="path7"></span></span>
                                        </div>
                                        <h3>Premium Quality <br />Products</h3>
                                    </div>
                                </li>
                                <li className="col-xl-4 col-lg-4 col-md-4">
                                    <div className="about-style3__content-single">
                                        <div className="about-style3__content-single-icon">
                                            <span className="icon-check-mark"><span className="path1"></span><span
                                                    className="path2"></span><span className="path3"></span><span
                                                    className="path4"></span><span className="path5"></span><span
                                                    className="path6"></span><span className="path7"></span></span>
                                        </div>
                                        <h3>Innovation & <br />Growth</h3>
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