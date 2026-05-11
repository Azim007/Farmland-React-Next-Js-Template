'use client'

import { Autoplay, Navigation, Pagination, EffectFade } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import Image from "next/image";
import Link from "next/link";

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation, EffectFade],

    slidesPerView: 1,
    spaceBetween: 0,

    loop: true,

    speed: 1800, // 👈 smooth transition duration

    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },

    effect: "fade",

    fadeEffect: {
        crossFade: true, // 👈 smoother fade blending
    },

    navigation: {
        nextEl: '.banner-slider-button-prev',
        prevEl: '.banner-slider-button-next',
    },

    breakpoints: {
        320: {
            slidesPerView: 1,
        },
        575: {
            slidesPerView: 1,
        },
        767: {
            slidesPerView: 1,
        },
        991: {
            slidesPerView: 1,
        },
        1199: {
            slidesPerView: 1,
        },
        1350: {
            slidesPerView: 1,
        },
    }
}

export default function Banner() {
  return (
    <>
        <section className="main-slider-style4">
            <div className="main-slider-style4__shape-bg"
                style={{ backgroundImage: "url(/assets/images/shapes/section-bottom-shape.png)" }}></div>
            <Swiper {...swiperOptions} className="banner-slider">
                <SwiperSlide>
                    <div className="main-slider-style4__inner">
                        <div className="image-layer"
                            style={{ backgroundImage: "url(/assets/images/slides/slide-v4-1.jpg)" }}>
                        </div>
                        <div className="container">
                            <div className="content-box">

                                <div className="sub-title">
                                    <h5>Sustainable Farming</h5>
                                </div>
                                <div className="big-title">
                                    <h2>Pure & Natural <br /> Harvests</h2>
                                </div>
                                <div className="shape-box">
                                    <Image src="/assets/images/shapes/main-slider-style4-shape-1.png" alt="Shape" width={110} height={12} priority />
                                </div>
                                <div className="text-box">
                                    <p>Growing fresh, natural harvests with care & dedication to <br />
                                        bring you the best of nature&apos;s bounty.</p>
                                </div>
                                <div className="btn-box">
                                    <Link className="btn-one" href="#">
                                        <i className="icon-arrow"></i>
                                        <span className="txt">Visit Our Farm</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="main-slider-style4__inner">
                        <div className="image-layer"
                            style={{ backgroundImage: "url(/assets/images/slides/slide-v4-2.jpg)" }}>
                        </div>
                        <div className="container">
                            <div className="content-box">
                                <div className="sub-title">
                                    <h5>Team Behind</h5>
                                </div>
                                <div className="big-title">
                                    <h2>Taste of Real <br /> Farm Freshness!</h2>
                                </div>
                                <div className="shape-box">
                                    <Image src="/assets/images/shapes/main-slider-style4-shape-1.png" alt="Shape" width={110} height={12} priority />
                                </div>
                                <div className="text-box">
                                    <p>
                                        Experience pure, natural flavors with farm-fresh products grown
                                        and harvested with care and quality.
                                    </p>
                                </div>
                                <div className="btn-box">
                                    <Link className="btn-one" href="#">
                                        <i className="icon-arrow"></i>
                                        <span className="txt">Visit Our Farm</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="main-slider-style4__inner">
                        <div className="image-layer"
                            style={{ backgroundImage: "url(/assets/images/slides/slide-v4-3.jpg)" }}>
                        </div>
                        <div className="container">
                            <div className="content-box">
                                <div className="sub-title">
                                    <h5>20k+ Customers</h5>
                                </div>
                                <div className="big-title">
                                    <h2>Trusted Farming<br /> Partners!</h2>
                                </div>
                                <div className="shape-box">
                                    <Image src="/assets/images/shapes/main-slider-style4-shape-1.png" alt="Shape" width={110} height={12} priority />
                                </div>
                                <div className="text-box">
                                    <p>
                                        Reliable and dedicated farming partners committed to quality,<br />
                                        sustainability, and fresh produce.
                                    </p>
                                </div>
                                <div className="btn-box">
                                    <Link className="btn-one" href="#">
                                        <i className="icon-arrow"></i>
                                        <span className="txt">Visit Our Farm</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>

            <div className="main-slider-nav">
                <div className="main-slider-nav__control banner-slider-button-prev">
                    <span><i className="icon-arrow-right" aria-hidden="true"></i></span>
                </div>
                <div className="main-slider-nav__control banner-slider-button-next">
                    <span><i className="icon-arrow" aria-hidden="true"></i></span>
                </div>
            </div>

        </section>
    </>
  )
}