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
            slidesPerView: 2,
            spaceBetween: 30,
        },
        767: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        991: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
        1199: {
            slidesPerView: 4,
            spaceBetween: 30,
        },
        1350: {
            slidesPerView: 4,
            spaceBetween: 30,
        },
    }
}

export default function Products_Section() {
  return (
    <>
        <section className="products-style3">
            <div className="container">
                <div className="sec-title sec-title-animation animation-style2">
                    <div className="sub-title">
                        <div className="icon">
                            <i className="icon-hat"></i>
                        </div>
                        <h4>Products</h4>
                    </div>
                    <h2 className="title-animation">Eco-Friendly Farming Practices</h2>
                </div>
            </div>
            <div className="auto-container">
                <div className="products-style3__inner owl-nav-style-one">
                    <Swiper {...swiperOptions} className="products-style3-carousel">
                        <SwiperSlide>
                            <div className="single-products-style3">
                                <div className="single-products-style3__inner">
                                    <div className="single-service-style3__content-round">
                                        <div className="single-service-style3__content-round-pattern"
                                            style={{ backgroundImage: "url(/assets/images/pattern/thm-pattern1.png)" }}>
                                        </div>
                                    </div>
                                    <div className="single-service-style3__content">
                                        <div className="single-service-style3__content-pattern"
                                            style={{ backgroundImage: "url(/assets/images/pattern/thm-pattern1.png)" }}>
                                        </div>
                                        <div className="single-service-style3__content-inner">
                                            <div className="single-service-style3__content-count">01</div>
                                            <div className="single-service-style3__content-title">
                                                <h3><Link href="/service-single-1-fresh-produce">Fresh Produce</Link></h3>
                                                <Image src="/assets/images/shapes/service-v1-shape1.png" alt="Shape" width={69} height={20} priority />
                                            </div>
                                            <div className="single-service-style3__content-text">
                                                <p>We provide high-quality breeding <br />services to improve livestock
                                                    genetics <br />and productivity.</p>
                                            </div>
                                            <div className="single-service-style3__content-bottom">
                                                <div className="single-service-style3__content-icon">
                                                    <span className="icon-beet"><span className="path1"></span><span
                                                            className="path2"></span><span className="path3"></span></span>
                                                </div>
                                                <div className="single-service-style3__content-btn">
                                                    <Link href="/service-single-1-fresh-produce">
                                                        <i className="icon-arrow"></i>
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-products-style3">
                                <div className="single-products-style3__inner">
                                    <div className="single-service-style3__content-round">
                                        <div className="single-service-style3__content-round-pattern"
                                            style={{ backgroundImage: "url(/assets/images/pattern/thm-pattern1.png)" }}>
                                        </div>
                                    </div>
                                    <div className="single-service-style3__content">
                                        <div className="single-service-style3__content-pattern"
                                            style={{ backgroundImage: "url(/assets/images/pattern/thm-pattern1.png)" }}>
                                        </div>
                                        <div className="single-service-style3__content-inner">
                                            <div className="single-service-style3__content-count">02</div>
                                            <div className="single-service-style3__content-title">
                                                <h3><Link href="service-single-2-dairy-products.html">Dairy Products</Link></h3>
                                                <Image src="/assets/images/shapes/service-v1-shape1.png" alt="Shape" width={69} height={20} priority />
                                            </div>
                                            <div className="single-service-style3__content-text">
                                                <p>Our veterinarians offer health checkups, <br />vaccinations & disease
                                                    management <br />for your livestock.</p>
                                            </div>
                                            <div className="single-service-style3__content-bottom">
                                                <div className="single-service-style3__content-icon">
                                                    <span className="icon-seeds"><span className="path1"></span><span
                                                            className="path2"></span><span className="path3"></span><span
                                                            className="path4"></span></span>
                                                </div>
                                                <div className="single-service-style3__content-btn">
                                                    <Link href="service-single-2-dairy-products.html">
                                                        <i className="icon-arrow"></i>
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-products-style3">
                                <div className="single-products-style3__inner">
                                    <div className="single-service-style3__content-round">
                                        <div className="single-service-style3__content-round-pattern"
                                            style={{ backgroundImage: "url(/assets/images/pattern/thm-pattern1.png)" }}>
                                        </div>
                                    </div>
                                    <div className="single-service-style3__content">
                                        <div className="single-service-style3__content-pattern"
                                            style={{ backgroundImage: "url(/assets/images/pattern/thm-pattern1.png)" }}>
                                        </div>
                                        <div className="single-service-style3__content-inner">
                                            <div className="single-service-style3__content-count">03</div>
                                            <div className="single-service-style3__content-title">
                                                <h3><Link href="service-single-3-livestock.html">Livestock Products</Link></h3>
                                                <Image src="/assets/images/shapes/service-v1-shape1.png" alt="Shape" width={69} height={20} priority />
                                            </div>
                                            <div className="single-service-style3__content-text">
                                                <p>Join our training programs to learn <br />best practices in livestock
                                                    management, <br />feeding, and care.</p>
                                            </div>
                                            <div className="single-service-style3__content-bottom">
                                                <div className="single-service-style3__content-icon">
                                                    <span className="icon-chicken"><span className="path1"></span><span
                                                            className="path2"></span><span className="path3"></span></span>
                                                </div>
                                                <div className="single-service-style3__content-btn">
                                                    <Link href="service-single-3-livestock.html">
                                                        <i className="icon-arrow"></i>
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-products-style3">
                                <div className="single-products-style3__inner">
                                    <div className="single-service-style3__content-round">
                                        <div className="single-service-style3__content-round-pattern"
                                            style={{ backgroundImage: "url(/assets/images/pattern/thm-pattern1.png)" }}>
                                        </div>
                                    </div>
                                    <div className="single-service-style3__content">
                                        <div className="single-service-style3__content-pattern"
                                            style={{ backgroundImage: "url(/assets/images/pattern/thm-pattern1.png)" }}>
                                        </div>
                                        <div className="single-service-style3__content-inner">
                                            <div className="single-service-style3__content-count">04</div>
                                            <div className="single-service-style3__content-title">
                                                <h3><Link href="service-single-5-grains-cereals.html">Grains & Cereals</Link></h3>
                                                <Image src="/assets/images/shapes/service-v1-shape1.png" alt="Shape" width={69} height={20} priority />
                                            </div>
                                            <div className="single-service-style3__content-text">
                                                <p>Join our training programs to learn <br />best practices in livestock
                                                    management, <br />feeding, and care.</p>
                                            </div>
                                            <div className="single-service-style3__content-bottom">
                                                <div className="single-service-style3__content-icon">
                                                    <span className="icon-feeding"><span className="path1"></span><span
                                                            className="path2"></span><span className="path3"></span></span>
                                                </div>
                                                <div className="single-service-style3__content-btn">
                                                    <Link href="service-single-5-grains-cereals.html">
                                                        <i className="icon-arrow"></i>
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-products-style3">
                                <div className="single-products-style3__inner">
                                    <div className="single-service-style3__content-round">
                                        <div className="single-service-style3__content-round-pattern"
                                            style={{ backgroundImage: "url(/assets/images/pattern/thm-pattern1.png)" }}>
                                        </div>
                                    </div>
                                    <div className="single-service-style3__content">
                                        <div className="single-service-style3__content-pattern"
                                            style={{ backgroundImage: "url(/assets/images/pattern/thm-pattern1.png)" }}>
                                        </div>
                                        <div className="single-service-style3__content-inner">
                                            <div className="single-service-style3__content-count">05</div>
                                            <div className="single-service-style3__content-title">
                                                <h3><Link href="service-single-4-poultry-eggs.html">Poultry</Link></h3>
                                                <Image src="/assets/images/shapes/service-v1-shape1.png" alt="Shape" width={69} height={20} priority />
                                            </div>
                                            <div className="single-service-style3__content-text">
                                                <p>Join our training programs to learn <br />best practices in livestock
                                                    management, <br />feeding, and care.</p>
                                            </div>
                                            <div className="single-service-style3__content-bottom">
                                                <div className="single-service-style3__content-icon">
                                                    <span className="icon-egg"><span className="path1"></span><span
                                                            className="path2"></span><span className="path3"></span></span>
                                                </div>
                                                <div className="single-service-style3__content-btn">
                                                    <Link href="service-single-4-poultry-eggs.html">
                                                        <i className="icon-arrow"></i>
                                                    </Link>
                                                </div>
                                            </div>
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
        </section>
    </>
  )
}