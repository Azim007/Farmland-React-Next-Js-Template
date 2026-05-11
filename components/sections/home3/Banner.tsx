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

    // Pagination
    pagination: {
        el: '.slider-swiper-pagination',
        clickable: true,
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
        <section className="main-slider-style3">
            <Swiper {...swiperOptions} className="banner-slider-two">
                <div className="rating-box">
                    <div className="rating-box__inner">
                        <div className="rating-box-left">
                            <div className="icon">
                                <i className="icon-rate-star-button"></i>
                                <div className="point">
                                    <h4>4.9</h4>
                                </div>
                            </div>
                            <ul>
                                <li className="one">
                                    <div className="img-box">
                                        <Image src="/assets/images/slides/slider-v3__rating-img1.jpg" alt="Image" width={54} height={54} priority />
                                    </div>
                                </li>
                                <li>
                                    <div className="img-box">
                                        <Image src="/assets/images/slides/slider-v3__rating-img2.jpg" alt="Image" width={54} height={54} priority />
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="rating-box-right">
                            <p>From 1.2Million Customers</p>
                        </div>
                    </div>
                </div>

                <div className="main-slider-style3__shape1">
                    <Image src="/assets/images/shapes/main-slider-v3-shape1.png" alt="Shape" width={100} height={111} priority />
                </div>
                <SwiperSlide>
                    <div className="slide-item">
                        <div className="image-layer" style={{ backgroundImage: "url(/assets/images/slides/slide-v3-1.jpg)" }}>
                        </div>
                        <div className="main-slider-style3__inner">
                            <div className="main-slider-style3__inner-bg"
                                style={{ backgroundImage: "url(/assets/images/backgrounds/slider-v3-right-bg.png)" }}>
                            </div>
                            <div className="container">
                                <div className="content-box">
                                    <div className="sub-title">
                                        <div className="icon">
                                            <i className="icon-hat"></i>
                                        </div>
                                        <h4>Welcome</h4>
                                    </div>
                                    <div className="big-title">
                                        <h2><span>Agriculture</span> Farming Services</h2>
                                    </div>
                                    <div className="text-box">
                                        <p>Providing sustainable agriculture solutions, from crop cultivation
                                            tolivestock care.</p>
                                    </div>
                                    <div className="btn-box">
                                        <Link className="btn-one" href="/contact">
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
                    <div className="slide-item">
                        <div className="image-layer" style={{ backgroundImage: "url(/assets/images/slides/slide-v3-2.jpg)" }}>
                        </div>
                        <div className="main-slider-style3__inner">
                            <div className="main-slider-style3__inner-bg"
                                style={{ backgroundImage: "url(/assets/images/backgrounds/slider-v3-right-bg.png)" }}>
                            </div>
                            <div className="container">
                                <div className="content-box">
                                    <div className="sub-title">
                                        <div className="icon">
                                            <i className="icon-hat"></i>
                                        </div>
                                        <h4>Welcome</h4>
                                    </div>
                                    <div className="big-title">
                                        <h2><span>Farm Raised,</span> Naturally Better</h2>
                                    </div>
                                    <div className="text-box">
                                        <p>Raised with care, our farm livestock ensures natural
                                            quality and sustainability.</p>
                                    </div>
                                    <div className="btn-box">
                                        <Link className="btn-one" href="/contact">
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
                    <div className="slide-item">
                        <div className="image-layer" style={{ backgroundImage: "url(/assets/images/slides/slide-v3-3.jpg)" }}>
                        </div>
                        <div className="main-slider-style3__inner">
                            <div className="main-slider-style3__inner-bg"
                                style={{ backgroundImage: "url(/assets/images/backgrounds/slider-v3-right-bg.png)" }}>
                            </div>
                            <div className="container">
                                <div className="content-box">
                                    <div className="sub-title">
                                        <div className="icon">
                                            <i className="icon-hat"></i>
                                        </div>
                                        <h4>Welcome</h4>
                                    </div>
                                    <div className="big-title">
                                        <h2><span>Farm Fresh,</span> Always the Best</h2>
                                    </div>
                                    <div className="text-box">
                                        <p>Guaranteed quality, natural goodness, and freshness
                                            in every product.</p>
                                    </div>
                                    <div className="btn-box">
                                        <Link className="btn-one" href="/contact">
                                            <i className="icon-arrow"></i>
                                            <span className="txt">What We Do</span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>

            </Swiper>


            <div className="slider-swiper-pagination" id="main-slider-pagination"></div>
            <div className="main-slider-style3__nav">
                <div className="main-slider-style3__nav-control banner-slider-button-prev">
                    <span><i className="icon-arrow-up" aria-hidden="true"></i></span>
                </div>
                <div className="main-slider-style3__nav-control banner-slider-button-next">
                    <span><i className="icon-arrow-down" aria-hidden="true"></i></span>
                </div>
            </div>

        </section>
    </>
  )
}