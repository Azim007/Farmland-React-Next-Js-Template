import Image from "next/image";
import Link from "next/link";


export default function About_Section() {
  return (
    <>
        <section className="about-style2">
            <div className="about-style2__bg" style={{ backgroundImage: "url(/assets/images/about/about-v2-1.jpg)" }}>
            </div>
            <div className="about-style2__shape">
                <Image src="/assets/images/shapes/about-v2-shape.png" alt="Shape" width={721} height={947} priority />
            </div>
            <div className="container">
                <div className="about-style2__content">
                    <div className="sec-title sec-title-animation animation-style2">
                        <div className="sub-title">
                            <div className="icon">
                                <i className="icon-hat"></i>
                            </div>
                            <h4>About Us</h4>
                        </div>
                        <h2 className="title-animation">Raising Healthy Livestock, Naturally</h2>
                    </div>
                    <div className="about-style2__content-text">
                        <p>Rooted in tradition, growing with care—our farm nurtures life and quality.</p>
                    </div>
                    <div className="about-style2__content-inner">
                        <div className="row">
                            <div className="col-xl-6 col-lg-6">
                                <div className="about-style2__single">
                                    <div className="about-style2__single-icon">
                                        <div className="about-style2__single-icon-inner">
                                            <i className="icon-farm-1"></i>
                                        </div>
                                    </div>
                                    <div className="about-style2__single-content">
                                        <div className="about-style2__single-content-title">
                                            <h3><Link href="/history">Our Story</Link></h3>
                                            <p>Since 1985, our farm has raised healthy livestock and produced fresh
                                                dairy and meat.</p>
                                        </div>
                                        <ul className="about-style2__single-content-list">
                                            <li>
                                                <div className="icon">
                                                    <span className="icon-check-mark"><span className="path1"></span><span
                                                            className="path2"></span><span className="path3"></span><span
                                                            className="path4"></span><span className="path5"></span><span
                                                            className="path6"></span><span className="path7"></span></span>
                                                </div>
                                                <h4>Direct from Farm</h4>
                                            </li>
                                            <li>
                                                <div className="icon">
                                                    <span className="icon-check-mark"><span className="path1"></span><span
                                                            className="path2"></span><span className="path3"></span><span
                                                            className="path4"></span><span className="path5"></span><span
                                                            className="path6"></span><span className="path7"></span></span>
                                                </div>
                                                <h4>Farm-Fresh Quality</h4>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-6 col-lg-6">
                                <div className="about-style2__single two">
                                    <div className="about-style2__single-icon">
                                        <div className="about-style2__single-icon-inner">
                                            <i className="icon-handshake"></i>
                                        </div>
                                    </div>
                                    <div className="about-style2__single-content">
                                        <div className="about-style2__single-content-title">
                                            <h3><Link href="/team">Our Commitment</Link></h3>
                                            <p>We uphold sustainability, ethical care, and fresh, high-quality live-
                                                stock products.</p>
                                        </div>
                                        <ul className="about-style2__single-content-list">
                                            <li>
                                                <div className="icon">
                                                    <span className="icon-check-mark"><span className="path1"></span><span
                                                            className="path2"></span><span className="path3"></span><span
                                                            className="path4"></span><span className="path5"></span><span
                                                            className="path6"></span><span className="path7"></span></span>
                                                </div>
                                                <h4>Animal Welfare First</h4>
                                            </li>
                                            <li>
                                                <div className="icon">
                                                    <span className="icon-check-mark"><span className="path1"></span><span
                                                            className="path2"></span><span className="path3"></span><span
                                                            className="path4"></span><span className="path5"></span><span
                                                            className="path6"></span><span className="path7"></span></span>
                                                </div>
                                                <h4>Trusted by Many</h4>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="about-style2__content-btn">
                        <Link className="btn-one" href="/about">
                            <i className="icon-arrow"></i>
                            <span className="txt">More About Us</span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}