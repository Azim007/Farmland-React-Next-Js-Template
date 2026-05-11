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
        nextEl: '.swiper-prev',
        prevEl: '.swiper-next',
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
            slidesPerView: 5,
            spaceBetween: 30,
        },
    }
}

export default function Partner_Section() {
  return (
    <>
        <div className="partner-style1">
            <div className="container">
                <div className="partners-style1__text">
                    <p>Partners in sustainable farming success.</p>
                </div>
                <div className="partner-style1__inner">
                    <Swiper {...swiperOptions} className="partner-style1-carousel">
                        <SwiperSlide>
                            <div className="single-partner-style1">
                                <Link href="#">
                                    <Image src="/assets/images/brand/brand-1-1.png" alt="Brand" width={233} height={100} priority />
                                </Link>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-partner-style1">
                                <Link href="#">
                                    <Image src="/assets/images/brand/brand-1-2.png" alt="Brand" width={233} height={100} priority />
                                </Link>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-partner-style1">
                                <Link href="#">
                                    <Image src="/assets/images/brand/brand-1-3.png" alt="Brand" width={233} height={100} priority />
                                </Link>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-partner-style1">
                                <Link href="#">
                                    <Image src="/assets/images/brand/brand-1-4.png" alt="Brand" width={233} height={100} priority />
                                </Link>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-partner-style1">
                                <Link href="#">
                                    <Image src="/assets/images/brand/brand-1-5.png" alt="Brand" width={233} height={100} priority />
                                </Link>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-partner-style1">
                                <Link href="#">
                                    <Image src="/assets/images/brand/brand-1-1.png" alt="Brand" width={233} height={100} priority />
                                </Link>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-partner-style1">
                                <Link href="#">
                                    <Image src="/assets/images/brand/brand-1-2.png" alt="Brand" width={233} height={100} priority />
                                </Link>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-partner-style1">
                                <Link href="#">
                                    <Image src="/assets/images/brand/brand-1-3.png" alt="Brand" width={233} height={100} priority />
                                </Link>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-partner-style1">
                                <Link href="#">
                                    <Image src="/assets/images/brand/brand-1-4.png" alt="Brand" width={233} height={100} priority />
                                </Link>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-partner-style1">
                                <Link href="#">
                                    <Image src="/assets/images/brand/brand-1-5.png" alt="Brand" width={233} height={100} priority />
                                </Link>
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </div>
            </div>
        </div>
    </>
  )
}