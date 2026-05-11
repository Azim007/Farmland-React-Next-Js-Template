'use client'

import { Autoplay, Navigation, Pagination, EffectFade } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import Link from "next/link";
import Image from "next/image";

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
        <section className="main-slider-style1">
            <Swiper {...swiperOptions} className="swiper-container banner-slider-two">
                <SwiperSlide>
                    <div className="swiper-slide">
                        <div className="main-slider-style1__inner">
                            <div className="image-layer"
                                style={{ backgroundImage: "url(assets/images/slides/slide-v1-1.jpg)" }}>
                            </div>
                            <div className="container">
                                <div className="main-slider-style1__content">
                                    <div className="main-slider-style1__content-left">
                                        <div className="main-slider-style1__content-left-shape1">
                                            <Image src="/assets/images/shapes/slider-v1__shape1.png" alt="Shape" width={414} height={100} priority />
                                        </div>
                                        <div className="main-slider-style1__content-left-shape2">
                                            <Image src="/assets/images/shapes/slider-v1__shape2.png" alt="Shape" width={416} height={101} priority />
                                        </div>
                                        <div className="main-slider-style1__content-left-shape3">
                                            <Image src="/assets/images/shapes/slider-v1__shape3.png" alt="Shape" width={56} height={12} priority />
                                        </div>
                                        <div className="main-slider-style1__content-left-shape4">
                                            <Image src="/assets/images/shapes/slider-v1__shape3.png" alt="Shape" width={56} height={12} priority />
                                        </div>
                                        <div className="main-slider-style1__content-left-inner">
                                            <div className="main-slider-style1__content-left-sub-title">
                                                <div className="icon">
                                                    <i className="icon-hat"></i>
                                                </div>
                                                <h4>Welcome to Farmland</h4>
                                            </div>
                                            <div className="main-slider-style1__content-left-big-title">
                                                <h2>Cultivating <br />Nature&apos;s<br /> Bounty, Just <br />for You!</h2>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="main-slider-style1__content-right">
                                        <div className="main-slider-style1__content-right-shape">
                                            <Image src="/assets/images/shapes/slider-v1__shape4.png" alt="Shape" width={370} height={368} priority />
                                        </div>
                                        <div className="main-slider-style1__content-right-inner">
                                            <div className="main-slider-style1__content-right-text">
                                                <p>
                                                    Growing fresh, natural<br /> harvests with care & dedication<br /> to
                                                    bring you the best of<br /> nature&apos;s bounty, sustainably <br />and
                                                    ethically.
                                                </p>
                                            </div>
                                            <div className="main-slider-style1__content-right-btn">
                                                <Link className="btn-one" href="/about">
                                                    <i className="icon-arrow"></i>
                                                    <span className="txt">What We Do</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="swiper-slide">
                        <div className="main-slider-style1__inner">
                            <div className="image-layer"
                                style={{ backgroundImage: "url(assets/images/slides/slide-v1-2.jpg)" }}>
                            </div>
                            <div className="container">
                                <div className="main-slider-style1__content">
                                    <div className="main-slider-style1__content-left">
                                        <div className="main-slider-style1__content-left-shape1">
                                            <Image src="/assets/images/shapes/slider-v1__shape1.png" alt="Shape" width={414} height={100} priority />
                                        </div>
                                        <div className="main-slider-style1__content-left-shape2">
                                            <Image src="/assets/images/shapes/slider-v1__shape2.png" alt="Shape" width={416} height={101} priority />
                                        </div>
                                        <div className="main-slider-style1__content-left-shape3">
                                            <Image src="/assets/images/shapes/slider-v1__shape3.png" alt="Shape" width={56} height={12} priority />
                                        </div>
                                        <div className="main-slider-style1__content-left-shape4">
                                            <Image src="/assets/images/shapes/slider-v1__shape3.png" alt="Shape" width={56} height={12} priority />
                                        </div>
                                        <div className="main-slider-style1__content-left-inner">
                                            <div className="main-slider-style1__content-left-sub-title">
                                                <div className="icon">
                                                    <i className="icon-hat"></i>
                                                </div>
                                                <h4>Welcome to Farmland</h4>
                                            </div>
                                            <div className="main-slider-style1__content-left-big-title">
                                                <h2>Fresh & <br />Natural Farm <br />Products for <br />Everyone.</h2>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="main-slider-style1__content-right">
                                        <div className="main-slider-style1__content-right-shape">
                                            <Image src="/assets/images/shapes/slider-v1__shape4.png" alt="Shape" width={370} height={368} priority />
                                        </div>
                                        <div className="main-slider-style1__content-right-inner">
                                            <div className="main-slider-style1__content-right-text">
                                                <p>
                                                    Fresh, natural, and <br />sustainably grown farm products,
                                                    <br />cultivatedwith care to bring <br />quality, nutrition, and
                                                    goodness <br />to every home.
                                                </p>
                                            </div>
                                            <div className="main-slider-style1__content-right-btn">
                                                <Link className="btn-one" href="/service-single-1-fresh-produce">
                                                    <i className="icon-arrow"></i>
                                                    <span className="txt">Shop Fresh</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="swiper-slide">
                        <div className="main-slider-style1__inner">
                            <div className="image-layer"
                                style={{ backgroundImage: "url(assets/images/slides/slide-v1-3.jpg)" }}>
                            </div>
                            <div className="container">
                                <div className="main-slider-style1__content">
                                    <div className="main-slider-style1__content-left">
                                        <div className="main-slider-style1__content-left-shape1">
                                            <Image src="/assets/images/shapes/slider-v1__shape1.png" alt="Shape" width={414} height={100} priority />
                                        </div>
                                        <div className="main-slider-style1__content-left-shape2">
                                            <Image src="/assets/images/shapes/slider-v1__shape2.png" alt="Shape" width={416} height={101} priority />
                                        </div>
                                        <div className="main-slider-style1__content-left-shape3">
                                            <Image src="/assets/images/shapes/slider-v1__shape3.png" alt="Shape" width={56} height={12} priority />
                                        </div>
                                        <div className="main-slider-style1__content-left-shape4">
                                            <Image src="/assets/images/shapes/slider-v1__shape3.png" alt="Shape" width={56} height={12} priority />
                                        </div>
                                        <div className="main-slider-style1__content-left-inner">
                                            <div className="main-slider-style1__content-left-sub-title">
                                                <div className="icon">
                                                    <i className="icon-hat"></i>
                                                </div>
                                                <h4>Welcome to Farmland</h4>
                                            </div>
                                            <div className="main-slider-style1__content-left-big-title">
                                                <h2>The Heart <br />and Skilled <br />Hands of True <br />Farming.</h2>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="main-slider-style1__content-right">
                                        <div className="main-slider-style1__content-right-shape">
                                            <Image src="/assets/images/shapes/slider-v1__shape4.png" alt="Shape" width={370} height={368} priority />
                                        </div>
                                        <div className="main-slider-style1__content-right-inner">
                                            <div className="main-slider-style1__content-right-text">
                                                <p>
                                                    Passionate farmers with <br />skilled hands, nurturing the land<br />
                                                    with care, ensuring quality<br /> harvests, sustainability & fresh<br />
                                                    farm produce for all.
                                                </p>
                                            </div>
                                            <div className="main-slider-style1__content-right-btn">
                                                <Link className="btn-one" href="/team">
                                                    <i className="icon-arrow"></i>
                                                    <span className="txt">Our Farmers</span>
                                                </Link>
                                            </div>
                                        </div>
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