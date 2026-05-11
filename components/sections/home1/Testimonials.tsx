'use client'
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

import Image from "next/image";
import Partner_Section from "./Partner";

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
        nextEl: '.testimonial-slider-button-next',
        prevEl: '.testimonial-slider-button-prev',
    },

    // Pagination
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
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
            slidesPerView: 1,
            spaceBetween: 30,
        },
        1199: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        1350: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
    }
}

export default function Testimonials_Section() {
  return (
    <>
        <section className="testimonials-partners">
            <div className="testimonials-partners__bg"
                style={{ backgroundImage: "url(/assets/images/backgrounds/testimonials-partners__bg.jpg)" }}>
            </div>
            
            <div className="testimoial-style1">
                <div className="container">
                    <div className="testimoial-style1__inner">

                        <div className="testimonial-slider-control-wrap">
                            <div className="swiper-counter">
                                <div className="swiper-pagination"></div>
                                <div id="total">03</div>
                            </div>
                        </div>
                        <div className="testimonial-slider-slider-nav">
                            <div className="testimonial-slider-button-prev">
                                <span><i className="icon-arrow-right" aria-hidden="true"></i></span>
                            </div>
                            <div className="testimonial-slider-button-next">
                                <span><i className="icon-arrow" aria-hidden="true"></i></span>
                            </div>
                        </div>

                        <div className="single-testimoial-style1">
                            <div className="row">
                                <div className="col-xl-2 col-lg-2 col-md-2">
                                    <div className="single-testimoial-style1__img">
                                        <div className="single-testimoial-style1__img-inner">
                                            <Image src="/assets/images/testimonial/testimonial-v1-1.jpg" alt="Image" width={140} height={140} priority />
                                            <ul className="one">
                                                <li></li>
                                                <li></li>
                                                <li></li>
                                                <li></li>
                                            </ul>
                                            <ul className="one two">
                                                <li></li>
                                                <li></li>
                                                <li></li>
                                                <li></li>
                                            </ul>
                                            <ul className="one three">
                                                <li></li>
                                                <li></li>
                                                <li></li>
                                                <li></li>
                                            </ul>
                                            <ul className="one four">
                                                <li></li>
                                                <li></li>
                                                <li></li>
                                                <li></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>


                                <div className="col-xl-8 col-lg-8 col-md-8">
                                    <Swiper {...swiperOptions} className="testimonial-slider">
                                        <SwiperSlide>
                                            <div className="single-testimoial-style1-item">
                                                <div className="testimoial-style1__content">
                                                    <div className="testimoial-style1__content-icon">
                                                        <div className="testimoial-style1__content-icon-bg"
                                                            style={{ backgroundImage: "url(/assets/images/backgrounds/testimoial-v1-icon__bg.png)" }}>
                                                        </div>
                                                        <i className="icon-dialog"></i>
                                                        <div className="testimoial-style1__content-round-text">
                                                            Customers Feedback
                                                        </div>
                                                    </div>
                                                    <div className="testimoial-style1__content-inner">
                                                        <div className="testimoial-style1__content-inner-bg"
                                                            style={{ backgroundImage: "url(/assets/images/pattern/testimoial-v1__pattern.jpg)" }}>
                                                        </div>
                                                        <div className="testimoial-style1__content-top">
                                                            <h3>Healthiest Produce Ever!</h3>
                                                            <p>I&apos;ve never tasted fresher fruits & vegetables!
                                                                Knowing
                                                                they&apos;re
                                                                <br />grown without chemicals makes all the
                                                                difference.
                                                                Healthy,
                                                                <br />delicious, and truly farm-fresh!.</p>
                                                        </div>
                                                        <div className="testimoial-style1__content-shape">
                                                            <Image src="/assets/images/shapes/activities-v1-fact__shape1.png" alt="Shape" width={110} height={12} priority />
                                                        </div>
                                                        <div className="testimoial-style1__content-bottom">
                                                            <p><span>Nathan Felix, </span>Eco-Conscious Buyer</p>
                                                            <div className="reting">
                                                                <i className="icon-rate-star-button"></i>
                                                                <p>4.9 out of 5</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </SwiperSlide>
                                        <SwiperSlide>
                                            <div className="single-testimoial-style1-item">
                                                <div className="testimoial-style1__content">
                                                    <div className="testimoial-style1__content-icon">
                                                        <div className="testimoial-style1__content-icon-bg"
                                                            style={{ backgroundImage: "url(/assets/images/backgrounds/testimoial-v1-icon__bg.png)" }}>
                                                        </div>
                                                        <i className="icon-dialog"></i>
                                                        <div className="testimoial-style1__content-round-text">
                                                            Customers Feedback
                                                        </div>
                                                    </div>
                                                    <div className="testimoial-style1__content-inner">
                                                        <div className="testimoial-style1__content-inner-bg"
                                                            style={{ backgroundImage: "url(/assets/images/pattern/testimoial-v1__pattern.jpg)" }}>
                                                        </div>
                                                        <div className="testimoial-style1__content-top">
                                                            <h3>Healthiest Produce Ever!</h3>
                                                            <p>I&apos;ve never tasted fresher fruits & vegetables!
                                                                Knowing
                                                                they&apos;re
                                                                <br />grown without chemicals makes all the
                                                                difference.
                                                                Healthy,
                                                                <br />delicious, and truly farm-fresh!.</p>
                                                        </div>
                                                        <div className="testimoial-style1__content-shape">
                                                            <Image src="/assets/images/shapes/activities-v1-fact__shape1.png" alt="Shape" width={110} height={12} priority />
                                                        </div>
                                                        <div className="testimoial-style1__content-bottom">
                                                            <p><span>Nathan Elis, </span>Eco-Conscious Buyer</p>
                                                            <div className="reting">
                                                                <i className="icon-rate-star-button"></i>
                                                                <p>4.9 out of 5</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </SwiperSlide>
                                        <SwiperSlide>
                                            <div className="single-testimoial-style1-item">
                                                <div className="testimoial-style1__content">
                                                    <div className="testimoial-style1__content-icon">
                                                        <div className="testimoial-style1__content-icon-bg"
                                                            style={{ backgroundImage: "url(/assets/images/backgrounds/testimoial-v1-icon__bg.png)" }}>
                                                        </div>
                                                        <i className="icon-dialog"></i>
                                                        <div className="testimoial-style1__content-round-text">
                                                            Customers Feedback
                                                        </div>
                                                    </div>
                                                    <div className="testimoial-style1__content-inner">
                                                        <div className="testimoial-style1__content-inner-bg"
                                                            style={{ backgroundImage: "url(/assets/images/pattern/testimoial-v1__pattern.jpg)" }}>
                                                        </div>
                                                        <div className="testimoial-style1__content-top">
                                                            <h3>Healthiest Produce Ever!</h3>
                                                            <p>I&apos;ve never tasted fresher fruits & vegetables!
                                                                Knowing
                                                                they&apos;re
                                                                <br />grown without chemicals makes all the
                                                                difference.
                                                                Healthy,
                                                                <br />delicious, and truly farm-fresh!.</p>
                                                        </div>
                                                        <div className="testimoial-style1__content-shape">
                                                            <Image src="/assets/images/shapes/activities-v1-fact__shape1.png" alt="Shape" width={110} height={12} priority />
                                                        </div>
                                                        <div className="testimoial-style1__content-bottom">
                                                            <p><span>Adam Felix, </span>Eco-Conscious Buyer</p>
                                                            <div className="reting">
                                                                <i className="icon-rate-star-button"></i>
                                                                <p>4.9 out of 5</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </SwiperSlide>

                                    </Swiper>
                                </div>


                                <div className="col-xl-2 col-lg-2 col-md-2">
                                    <div className="single-testimoial-style1__img">
                                        <div className="single-testimoial-style1__img-inner">
                                            <Image src="/assets/images/testimonial/testimonial-v1-2.jpg" alt="Image" width={140} height={140} priority />
                                            <ul className="one">
                                                <li></li>
                                                <li></li>
                                                <li></li>
                                                <li></li>
                                            </ul>
                                            <ul className="one two">
                                                <li></li>
                                                <li></li>
                                                <li></li>
                                                <li></li>
                                            </ul>
                                            <ul className="one three">
                                                <li></li>
                                                <li></li>
                                                <li></li>
                                                <li></li>
                                            </ul>
                                            <ul className="one four">
                                                <li></li>
                                                <li></li>
                                                <li></li>
                                                <li></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>


                    </div>
                </div>
            </div>
            
            <Partner_Section/>
        </section>
    </>
  )
}