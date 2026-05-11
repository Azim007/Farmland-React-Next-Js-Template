'use client'
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

import Image from "next/image";
import Link from "next/link";

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 1,
    spaceBetween: 30,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    loop: true,

    // Navigation
    navigation: {
        nextEl: '.owl-prev',
        prevEl: '.owl-next',
    },

    breakpoints: {
        320: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        575: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        767: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        991: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        1199: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        1350: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
    }
}

export default function Testimonials_Section() {
  return (
    <>
        <section className="testimonials-style2">
            <div className="testimonials-style2__bg"
                style={{ backgroundImage: "url(/assets/images/backgrounds/testimonials-v2__bg.jpg)" }}>
            </div>
            <div className="container">
                <div className="row">
                    <div className="col-xl-4">
                        <div className="testimonials-style2__content">
                            <div className="sec-title withtext white sec-title-animation animation-style2">
                                <div className="sub-title">
                                    <div className="icon">
                                        <i className="icon-hat"></i>
                                    </div>
                                    <h4>Testimonials</h4>
                                </div>
                                <h2 className="title-animation">Hear What <br />Our Cutomers <br />Express</h2>
                                <div className="text">
                                    <p>Real stories, genuine trust—See what our customers love about us.</p>
                                </div>
                            </div>
                            <div className="testimonials-style2__content-btn">
                                <Link href="/about">
                                    <i className="icon-arrow"></i>
                                    View More
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-8">
                        <div className="testimonials-style2__inner owl-nav-style-one">
                            <Swiper {...swiperOptions} className="testimonials-style2-carousel">
                                <SwiperSlide>
                                    <div className="single-testimonials-style2">
                                        <div className="single-testimonials-style2__img">
                                            <div className="single-testimonials-style2__img-bg"
                                                style={{ backgroundImage: "url(assets/images/backgrounds/testimonials-v2-img__bg.png)" }}>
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
                                                    <p>I've been buying farm-fresh milk from here for months, and the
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
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="single-testimonials-style2">
                                        <div className="single-testimonials-style2__img">
                                            <div className="single-testimonials-style2__img-bg"
                                                style={{ backgroundImage: "url(assets/images/backgrounds/testimonials-v2-img__bg.png)" }}>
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
                                                        flavorful. It’s great knowing I’m getting high-quality, ethically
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
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="single-testimonials-style2">
                                        <div className="single-testimonials-style2__img">
                                            <div className="single-testimonials-style2__img-bg"
                                                style={{ backgroundImage: "url(assets/images/backgrounds/testimonials-v2-img__bg.png)" }}>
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
                                                    <p>I've been buying farm-fresh milk from here for months, and the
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
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="single-testimonials-style2">
                                        <div className="single-testimonials-style2__img">
                                            <div className="single-testimonials-style2__img-bg"
                                                style={{ backgroundImage: "url(assets/images/backgrounds/testimonials-v2-img__bg.png)" }}>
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
                                                        flavorful. It’s great knowing I’m getting high-quality, ethically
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
                                </SwiperSlide>
                            </Swiper>
                            <div className="owl-nav">
                                <button type="button" className="owl-prev"><span className="left icon-arrow-right"></span></button>
                                <button type="button" className="owl-next"><span className="icon-arrow"></span></button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}