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
            slidesPerView: 2,
            spaceBetween: 30,
        },
        767: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
        991: {
            slidesPerView: 4,
            spaceBetween: 30,
        },
        1199: {
            slidesPerView: 5,
            spaceBetween: 30,
        },
        1350: {
            slidesPerView: 6,
            spaceBetween: 30,
        },
    }
}

export default function Farmed_Section() {
  return (
    <>
        <section className="farmed-for-you">
            <div className="container">
                <div className="sec-title withtext text-center sec-title-animation animation-style2">
                    <div className="sub-title">
                        <div className="icon">
                            <i className="icon-hat"></i>
                        </div>
                        <h4>Farmed for You</h4>
                    </div>
                    <h2 className="title-animation">Freshly Farmed for You</h2>
                    <div className="text">
                        <p>Delivering sustainable, high-quality farming solutions with <br/>innovation and care.</p>
                    </div>
                </div>
                <div className="farmed-for-you__inner">
                    <Swiper {...swiperOptions} className="farmed-for-you-carousel">
                        <SwiperSlide>
                            <div className="single-farmed-for-you">
                                <div className="single-farmed-for-you__content">
                                    <div className="single-farmed-for-you__content-icon">
                                        <Image src="/assets/images/icon/icon-carrot.png" alt="Icon" width={70} height={70} priority />
                                    </div>
                                    <div className="single-farmed-for-you__content-text">
                                        <h3><Link href="/services">Carrot</Link></h3>
                                        <p>Crisp, organic and naturally grown farm carrots.</p>
                                    </div>
                                    <div className="single-farmed-for-you__content-btn">
                                        <Link href="/services" className="btn-one1">
                                            <i className="icon-arrow"></i>
                                        </Link>
                                        <Link href="/services" className="btn-one2">
                                            Read More
                                            <i className="icon-arrow"></i>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-farmed-for-you">
                                <div className="single-farmed-for-you__content">
                                    <div className="single-farmed-for-you__content-icon">
                                        <Image src="/assets/images/icon/icon-corn.png" alt="Icon" width={70} height={70} priority />
                                    </div>
                                    <div className="single-farmed-for-you__content-text">
                                        <h3><Link href="/services">Corn</Link></h3>
                                        <p>Delicious, farm-grown and sweet golden corn.</p>
                                    </div>
                                    <div className="single-farmed-for-you__content-btn">
                                        <Link href="/services" className="btn-one1">
                                            <i className="icon-arrow"></i>
                                        </Link>
                                        <Link href="/services" className="btn-one2">
                                            Read More
                                            <i className="icon-arrow"></i>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-farmed-for-you">
                                <div className="single-farmed-for-you__content">
                                    <div className="single-farmed-for-you__content-icon">
                                        <Image src="/assets/images/icon/icon-beetroot.png" alt="Icon" width={70} height={70} priority />
                                    </div>
                                    <div className="single-farmed-for-you__content-text">
                                        <h3><Link href="/services">Beetroot</Link></h3>
                                        <p>Rich, organic, and naturally grown farm beetroots.</p>
                                    </div>
                                    <div className="single-farmed-for-you__content-btn">
                                        <Link href="/services" className="btn-one1">
                                            <i className="icon-arrow"></i>
                                        </Link>
                                        <Link href="/services" className="btn-one2">
                                            Read More
                                            <i className="icon-arrow"></i>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-farmed-for-you">
                                <div className="single-farmed-for-you__content">
                                    <div className="single-farmed-for-you__content-icon">
                                        <Image src="/assets/images/icon/icon-lemon.png" alt="Icon" width={70} height={70} priority />
                                    </div>
                                    <div className="single-farmed-for-you__content-text">
                                        <h3><Link href="/services">Lemon</Link></h3>
                                        <p>Zesty, organic, and naturally grown farm lemons.</p>
                                    </div>
                                    <div className="single-farmed-for-you__content-btn">
                                        <Link href="/services" className="btn-one1">
                                            <i className="icon-arrow"></i>
                                        </Link>
                                        <Link href="/services" className="btn-one2">
                                            Read More
                                            <i className="icon-arrow"></i>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-farmed-for-you">
                                <div className="single-farmed-for-you__content">
                                    <div className="single-farmed-for-you__content-icon">
                                        <Image src="/assets/images/icon/icon-bell-pepper.png" alt="Icon" width={70} height={70} priority />
                                    </div>
                                    <div className="single-farmed-for-you__content-text">
                                        <h3><Link href="/services">Bell Pepper</Link></h3>
                                        <p>Vibrant, organic, and farm- fresh bell peppers.</p>
                                    </div>
                                    <div className="single-farmed-for-you__content-btn">
                                        <Link href="/services" className="btn-one1">
                                            <i className="icon-arrow"></i>
                                        </Link>
                                        <Link href="/services" className="btn-one2">
                                            Read More
                                            <i className="icon-arrow"></i>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-farmed-for-you">
                                <div className="single-farmed-for-you__content">
                                    <div className="single-farmed-for-you__content-icon">
                                        <Image src="/assets/images/icon/icon-bitter-gourd.png" alt="Icon" width={70} height={70} priority />
                                    </div>
                                    <div className="single-farmed-for-you__content-text">
                                        <h3><Link href="/services">Bitter Gourd</Link></h3>
                                        <p>Packed with health, straight from our farm.</p>
                                    </div>
                                    <div className="single-farmed-for-you__content-btn">
                                        <Link href="/services" className="btn-one1">
                                            <i className="icon-arrow"></i>
                                        </Link>
                                        <Link href="/services" className="btn-one2">
                                            Read More
                                            <i className="icon-arrow"></i>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-farmed-for-you">
                                <div className="single-farmed-for-you__content">
                                    <div className="single-farmed-for-you__content-icon">
                                        <Image src="/assets/images/icon/icon-carrot.png" alt="Icon" width={70} height={70} priority />
                                    </div>
                                    <div className="single-farmed-for-you__content-text">
                                        <h3><Link href="/services">Carrot</Link></h3>
                                        <p>Crisp, organic and naturally grown farm carrots.</p>
                                    </div>
                                    <div className="single-farmed-for-you__content-btn">
                                        <Link href="/services" className="btn-one1">
                                            <i className="icon-arrow"></i>
                                        </Link>
                                        <Link href="/services" className="btn-one2">
                                            Read More
                                            <i className="icon-arrow"></i>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-farmed-for-you">
                                <div className="single-farmed-for-you__content">
                                    <div className="single-farmed-for-you__content-icon">
                                        <Image src="/assets/images/icon/icon-corn.png" alt="Icon" width={70} height={70} priority />
                                    </div>
                                    <div className="single-farmed-for-you__content-text">
                                        <h3><Link href="/services">Corn</Link></h3>
                                        <p>Delicious, farm-grown and sweet golden corn.</p>
                                    </div>
                                    <div className="single-farmed-for-you__content-btn">
                                        <Link href="/services" className="btn-one1">
                                            <i className="icon-arrow"></i>
                                        </Link>
                                        <Link href="/services" className="btn-one2">
                                            Read More
                                            <i className="icon-arrow"></i>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-farmed-for-you">
                                <div className="single-farmed-for-you__content">
                                    <div className="single-farmed-for-you__content-icon">
                                        <Image src="/assets/images/icon/icon-beetroot.png" alt="Icon" width={70} height={70} priority />
                                    </div>
                                    <div className="single-farmed-for-you__content-text">
                                        <h3><Link href="/services">Beetroot</Link></h3>
                                        <p>Rich, organic, and naturally grown farm beetroots.</p>
                                    </div>
                                    <div className="single-farmed-for-you__content-btn">
                                        <Link href="/services" className="btn-one1">
                                            <i className="icon-arrow"></i>
                                        </Link>
                                        <Link href="/services" className="btn-one2">
                                            Read More
                                            <i className="icon-arrow"></i>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-farmed-for-you">
                                <div className="single-farmed-for-you__content">
                                    <div className="single-farmed-for-you__content-icon">
                                        <Image src="/assets/images/icon/icon-lemon.png" alt="Icon" width={70} height={70} priority />
                                    </div>
                                    <div className="single-farmed-for-you__content-text">
                                        <h3><Link href="/services">Lemon</Link></h3>
                                        <p>Zesty, organic, and naturally grown farm lemons.</p>
                                    </div>
                                    <div className="single-farmed-for-you__content-btn">
                                        <Link href="/services" className="btn-one1">
                                            <i className="icon-arrow"></i>
                                        </Link>
                                        <Link href="/services" className="btn-one2">
                                            Read More
                                            <i className="icon-arrow"></i>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-farmed-for-you">
                                <div className="single-farmed-for-you__content">
                                    <div className="single-farmed-for-you__content-icon">
                                        <Image src="/assets/images/icon/icon-bell-pepper.png" alt="Icon" width={70} height={70} priority />
                                    </div>
                                    <div className="single-farmed-for-you__content-text">
                                        <h3><Link href="/services">Bell Pepper</Link></h3>
                                        <p>Vibrant, organic, and farm- fresh bell peppers.</p>
                                    </div>
                                    <div className="single-farmed-for-you__content-btn">
                                        <Link href="/services" className="btn-one1">
                                            <i className="icon-arrow"></i>
                                        </Link>
                                        <Link href="/services" className="btn-one2">
                                            Read More
                                            <i className="icon-arrow"></i>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-farmed-for-you">
                                <div className="single-farmed-for-you__content">
                                    <div className="single-farmed-for-you__content-icon">
                                        <Image src="/assets/images/icon/icon-bitter-gourd.png" alt="Icon" width={70} height={70} priority />
                                    </div>
                                    <div className="single-farmed-for-you__content-text">
                                        <h3><Link href="/services">Bitter Gourd</Link></h3>
                                        <p>Packed with health, straight from our farm.</p>
                                    </div>
                                    <div className="single-farmed-for-you__content-btn">
                                        <Link href="/services" className="btn-one1">
                                            <i className="icon-arrow"></i>
                                        </Link>
                                        <Link href="/services" className="btn-one2">
                                            Read More
                                            <i className="icon-arrow"></i>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    </Swiper>
                    <div className="swiper-counter">
                        <div className="swiper-pagination"></div>
                        <div id="total">12</div>
                    </div>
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