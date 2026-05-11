

'use client'

import { Autoplay, Navigation, Pagination, EffectFade } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import Link from "next/link";
import RoundTextScript from "@/components/elements/CircleText";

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
        <section className="main-slider-style2">
            <RoundTextScript />
            <Swiper {...swiperOptions} className="banner-slider">
                <SwiperSlide>
                    <div className="swiper-slide">
                        <div className="main-slider-style2__inner">
                            <div className="image-layer"
                                style={{ backgroundImage: "url(/assets/images/slides/slide-v2-1.jpg)" }}>
                            </div>
                            <div className="container">
                                <div className="main-slider-style2__content">
                                    <div className="main-slider-style2__curved-top">
                                        Guaranteed 100% Farm-Fresh Goodness
                                    </div>
                                    <div className="main-slider-style2__curved-bottom">
                                        Guaranteed 100% Farm-Fresh Goodness
                                    </div>
                                    <div className="sub-title">
                                        <h5>welcome to farmland</h5>
                                    </div>
                                    <div className="big-title">
                                        <h2>Pure & Fresh</h2>
                                    </div>
                                    <div className="title">
                                        <h3>Sustainable Dairy Excellence...</h3>
                                    </div>
                                    <div className="btn-box">
                                        <Link className="btn-one" href="/about">
                                            <i className="icon-arrow"></i>
                                            <span className="txt">What We Do</span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="swiper-slide">
                        <div className="main-slider-style2__inner">
                            <div className="image-layer"
                                style={{ backgroundImage: "url(/assets/images/slides/slide-v2-2.jpg)" }}>
                            </div>
                            <div className="container">
                                <div className="main-slider-style2__content">
                                    <div className="main-slider-style2__curved-top">
                                        Guaranteed 100% Farm-Fresh Goodness
                                    </div>
                                    <div className="main-slider-style2__curved-bottom">
                                        Guaranteed 100% Farm-Fresh Goodness
                                    </div>
                                    <div className="sub-title">
                                        <h5>Nurtured with Care</h5>
                                    </div>
                                    <div className="big-title">
                                        <h2>High Quality</h2>
                                    </div>
                                    <div className="title">
                                        <h3>Farm-Raised Livestock...</h3>
                                    </div>
                                    <div className="btn-box">
                                        <Link className="btn-one" href="/about">
                                            <i className="icon-arrow"></i>
                                            <span className="txt">What We Do</span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="swiper-slide">
                        <div className="main-slider-style2__inner">
                            <div className="image-layer"
                                style={{ backgroundImage: "url(/assets/images/slides/slide-v2-3.jpg)" }}>
                            </div>
                            <div className="container">
                                <div className="main-slider-style2__content">
                                    <div className="main-slider-style2__curved-top">
                                        Guaranteed 100% Farm-Fresh Goodness
                                    </div>
                                    <div className="main-slider-style2__curved-bottom">
                                        Guaranteed 100% Farm-Fresh Goodness
                                    </div>
                                    <div className="sub-title">
                                        <h5>Rich & Nutritious</h5>
                                    </div>
                                    <div className="big-title">
                                        <h2>Nature&apos;s Best</h2>
                                    </div>
                                    <div className="title">
                                        <h3>Dairy Products for You...</h3>
                                    </div>
                                    <div className="btn-box">
                                        <Link className="btn-one" href="/about">
                                            <i className="icon-arrow"></i>
                                            <span className="txt">What We Do</span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <div className="main-slider-nav">
                    <div className="main-slider-nav__control banner-slider-button-prev">
                        <span><i className="icon-arrow-right" aria-hidden="true"></i></span>
                    </div>
                    <div className="main-slider-nav__control banner-slider-button-next">
                        <span><i className="icon-arrow" aria-hidden="true"></i></span>
                    </div>
                </div>
            </Swiper>

        </section>
    </>
  )
}