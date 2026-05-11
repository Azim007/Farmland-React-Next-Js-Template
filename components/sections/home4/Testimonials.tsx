
import Image from "next/image";
import Link from "next/link";

export default function Testimonials_Section() {
  return (
    <>
        <section className="testimonials-style3">
            <div className="testimonials-style3__bg"
                style={{ backgroundImage: "url(/assets/images/backgrounds/testimonials-v3__bg.jpg)" }}>
                <div className="section-top-shape"
                    style={{ backgroundImage: "url(/assets/images/shapes/section-top-shape.png)" }}></div>
                <div className="section-bottom-shape"
                    style={{ backgroundImage: "url(/assets/images/shapes/section-bottom-shape.png)" }}></div>
            </div>
            <div className="container">
                <div className="sec-title withtext text-center white sec-title-animation animation-style2">
                    <div className="sub-title">
                        <div className="icon">
                            <i className="icon-hat"></i>
                        </div>
                        <h4>Testimonials</h4>
                    </div>
                    <h2 className="title-animation">What Our Cutomers Express</h2>
                    <div className="text">
                        <p>Real stories, genuine trust—See what our <br />customers love about us.</p>
                    </div>
                </div>
                <div className="row">


                    <div className="col-xl-4 col-lg-4">
                        <div className="single-testimonials-style2 single-testimonials-style2--style2">
                            <div className="single-testimonials-style2__img">
                                <div className="single-testimonials-style2__img-bg"
                                    style={{ backgroundImage: "url(/assets/images/backgrounds/testimonials-v2-img__bg.png)" }}>
                                </div>
                                <div className="single-testimonials-style2__img-inner">
                                    <Image src="/assets/images/testimonial/testimonial-v2-1.jpg" alt="Image" width={80} height={80} priority />
                                </div>
                            </div>
                            <div className="single-testimonials-style2__content">
                                <div className="single-testimonials-style2__top">
                                    <div className="single-testimonials-style2__top-inner">
                                        <div className="single-testimonials-style2__top-icon">
                                            <i className="icon-dialog"></i>
                                        </div>
                                        <div className="single-testimonials-style2__top-right">
                                            <div className="single-testimonials-style2__top-right-rating">
                                                <i className="icon-rate-star-button"></i>
                                            </div>
                                            <div className="single-testimonials-style2__top-right-text">
                                                <p>4.9 out of 5</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="single-testimonials-style2__top-text">
                                        <p>I&apos;ve been buying farm-fresh milk from here for months, and the
                                            quality is unbeatable. The taste is rich, creamy, and
                                            natural—nothing like store-bought!"</p>
                                    </div>
                                </div>
                                <div className="single-testimonials-style2__bottom">
                                    <div className="single-testimonials-style2__bottom-author">
                                        <h3>N.Felix</h3>
                                        <p>Restaurant Owner, Brisbane.</p>
                                    </div>
                                    <div className="single-testimonials-style2__bottom-day">
                                        <p>5 days ago</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-xl-4 col-lg-4">
                        <div className="single-testimonials-style2">
                            <div className="single-testimonials-style2__img">
                                <div className="single-testimonials-style2__img-bg"
                                    style={{ backgroundImage: "url(/assets/images/backgrounds/testimonials-v2-img__bg.png)" }}>
                                </div>
                                <div className="single-testimonials-style2__img-inner">
                                    <Image src="/assets/images/testimonial/testimonial-v2-2.jpg" alt="Image" width={80} height={80} priority />
                                </div>
                            </div>
                            <div className="single-testimonials-style2__content">
                                <div className="single-testimonials-style2__top">
                                    <div className="single-testimonials-style2__top-inner">
                                        <div className="single-testimonials-style2__top-icon">
                                            <i className="icon-dialog"></i>
                                        </div>
                                        <div className="single-testimonials-style2__top-right">
                                            <div className="single-testimonials-style2__top-right-rating">
                                                <i className="icon-rate-star-button"></i>
                                            </div>
                                            <div className="single-testimonials-style2__top-right-text">
                                                <p>4.9 out of 5</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="single-testimonials-style2__top-text">
                                        <p>The beef and chicken from this farm are incredibly fresh and
                                            flavorful. It&apos;s great knowing I&apos;m getting high-quality, ethically
                                            raised meat.</p>
                                    </div>
                                </div>
                                <div className="single-testimonials-style2__bottom">
                                    <div className="single-testimonials-style2__bottom-author">
                                        <h3>R.James</h3>
                                        <p>Happy Customer, Sydney.</p>
                                    </div>
                                    <div className="single-testimonials-style2__bottom-day">
                                        <p>8 days ago</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-xl-4 col-lg-4">
                        <div className="single-testimonials-style2 single-testimonials-style2--style2">
                            <div className="single-testimonials-style2__img">
                                <div className="single-testimonials-style2__img-bg"
                                    style={{ backgroundImage: "url(/assets/images/backgrounds/testimonials-v2-img__bg.png)" }}>
                                </div>
                                <div className="single-testimonials-style2__img-inner">
                                    <Image src="/assets/images/testimonial/testimonial-v2-1.jpg" alt="Image" width={80} height={80} priority />
                                </div>
                            </div>
                            <div className="single-testimonials-style2__content">
                                <div className="single-testimonials-style2__top">
                                    <div className="single-testimonials-style2__top-inner">
                                        <div className="single-testimonials-style2__top-icon">
                                            <i className="icon-dialog"></i>
                                        </div>
                                        <div className="single-testimonials-style2__top-right">
                                            <div className="single-testimonials-style2__top-right-rating">
                                                <i className="icon-rate-star-button"></i>
                                            </div>
                                            <div className="single-testimonials-style2__top-right-text">
                                                <p>4.9 out of 5</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="single-testimonials-style2__top-text">
                                        <p>I&apos;ve been buying farm-fresh milk from here for months, and the
                                            quality is unbeatable. The taste is rich, creamy, and
                                            natural—nothing like store-bought!"</p>
                                    </div>
                                </div>
                                <div className="single-testimonials-style2__bottom">
                                    <div className="single-testimonials-style2__bottom-author">
                                        <h3>T.Mark</h3>
                                        <p>Restaurant Owner, Brisbane.</p>
                                    </div>
                                    <div className="single-testimonials-style2__bottom-day">
                                        <p>10 days ago</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
                <div className="testimonials-style3__btn text-center">
                    <Link href="/about">
                        <i className="icon-arrow"></i>
                        More Testimonials
                    </Link>
                </div>
            </div>
        </section>
    </>
  )
}