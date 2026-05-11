import Image from "next/image";
import Link from "next/link";


export default function Service_Section() {
  return (
    <>
        <section className="service-style1">
            <div className="container">
                <div className="service-style1__top">
                    <div className="sec-title sec-title-animation animation-style2">
                        <div className="sub-title">
                            <div className="icon">
                                <i className="icon-hat"></i>
                            </div>
                            <h4>Services</h4>
                        </div>
                        <h2 className="title-animation">Our Livestock Services</h2>
                    </div>
                    <div className="service-style1__top-text">
                        <p>Delivering sustainable, high-quality farming solutions with <br />innovation and care.</p>
                    </div>
                </div>

                <div className="service-style1__inner">
                    <div className="row">

                        <div className="col-xl-4 col-lg-4">
                            <div className="single-service-style1">
                                <div className="single-service-style1__content">
                                    <div className="single-service-style1__content-pattern"
                                        style={{ backgroundImage: "url(/assets/images/pattern/thm-pattern1.png)" }}>
                                    </div>
                                    <div className="single-service-style1__content-round">
                                        <div className="single-service-style1__content-round-pattern"
                                            style={{ backgroundImage: "url(/assets/images/pattern/thm-pattern1.png)" }}>
                                        </div>
                                    </div>
                                    <div className="single-service-style1__content-inner">
                                        <div className="single-service-style1__content-count">01</div>
                                        <div className="single-service-style1__content-title">
                                            <h3><Link href="service-single-6-herbs-spices.html">Breeding Services</Link></h3>
                                            <Image src="/assets/images/shapes/service-v1-shape1.png" alt="Shape" width={69} height={20} priority />
                                        </div>
                                        <div className="single-service-style1__content-text">
                                            <p>We provide high-quality breeding services to improve livestock genetics
                                                and productivity.</p>
                                        </div>
                                        <div className="single-service-style1__content-icon">
                                            <span className="icon-chicken"><span className="path1"></span><span
                                                    className="path2"></span><span className="path3"></span></span>
                                        </div>
                                    </div>
                                </div>
                                <div className="single-service-style1__img">
                                    <Image src="/assets/images/service/service-v1-1.jpg" alt="Image" width={390} height={390} priority />
                                    <div className="single-service-style1__img-icon">
                                        <Link href="service-single-6-herbs-spices.html">
                                            <i className="icon-arrow"></i>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="col-xl-4 col-lg-4">
                            <div className="single-service-style1">
                                <div className="single-service-style1__content">
                                    <div className="single-service-style1__content-pattern"
                                        style={{ backgroundImage: "url(/assets/images/pattern/thm-pattern1.png)" }}>
                                    </div>
                                    <div className="single-service-style1__content-round">
                                        <div className="single-service-style1__content-round-pattern"
                                            style={{ backgroundImage: "url(/assets/images/pattern/thm-pattern1.png)" }}>
                                        </div>
                                    </div>
                                    <div className="single-service-style1__content-inner">
                                        <div className="single-service-style1__content-count">02</div>
                                        <div className="single-service-style1__content-title">
                                            <h3><Link href="service-single-7-natural-carrots.html">Veterinary Care</Link></h3>
                                            <Image src="/assets/images/shapes/service-v1-shape1.png" alt="Shape" width={69} height={20} priority />
                                        </div>
                                        <div className="single-service-style1__content-text">
                                            <p>Our veterinarians offer health checkups, vaccinations & disease
                                                management for your livestock.</p>
                                        </div>
                                        <div className="single-service-style1__content-icon">
                                            <span className="icon-seeds"><span className="path1"></span><span
                                                    className="path2"></span><span className="path3"></span><span
                                                    className="path4"></span></span>
                                        </div>
                                    </div>
                                </div>
                                <div className="single-service-style1__img">
                                    <Image src="/assets/images/service/service-v1-2.jpg" alt="Image" width={390} height={390} priority />
                                    <div className="single-service-style1__img-icon">
                                        <Link href="service-single-7-natural-carrots.html">
                                            <i className="icon-arrow"></i>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="col-xl-4 col-lg-4">
                            <div className="single-service-style1">
                                <div className="single-service-style1__content">
                                    <div className="single-service-style1__content-pattern"
                                        style={{ backgroundImage: "url(/assets/images/pattern/thm-pattern1.png)" }}>
                                    </div>
                                    <div className="single-service-style1__content-round">
                                        <div className="single-service-style1__content-round-pattern"
                                            style={{ backgroundImage: "url(/assets/images/pattern/thm-pattern1.png)" }}>
                                        </div>
                                    </div>
                                    <div className="single-service-style1__content-inner">
                                        <div className="single-service-style1__content-count">03</div>
                                        <div className="single-service-style1__content-title">
                                            <h3><Link href="/service-single-3-livestock">Livestock Training</Link></h3>
                                            <Image src="/assets/images/shapes/service-v1-shape1.png" alt="Shape" width={69} height={20} priority />
                                        </div>
                                        <div className="single-service-style1__content-text">
                                            <p>Join our training programs to learn best practices in livestock
                                                management, feeding, and care.</p>
                                        </div>
                                        <div className="single-service-style1__content-icon">
                                            <span className="icon-milk"><span className="path1"></span><span
                                                    className="path2"></span><span className="path3"></span></span>
                                        </div>
                                    </div>
                                </div>
                                <div className="single-service-style1__img">
                                    <Image src="/assets/images/service/service-v1-3.jpg" alt="Image" width={390} height={390} priority />
                                    <div className="single-service-style1__img-icon">
                                        <Link href="/service-single-3-livestock">
                                            <i className="icon-arrow"></i>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
                <div className="service-style1__btn text-center">
                    <Link className="btn-one" href="/services">
                        <i className="icon-arrow"></i>
                        <span className="txt">View All Services</span>
                    </Link>
                </div>
            </div>
        </section>
    </>
  )
}