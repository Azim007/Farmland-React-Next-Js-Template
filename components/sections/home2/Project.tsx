'use client'
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

import Link from "next/link";
import Image from "next/image";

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
            slidesPerView: 5,
            spaceBetween: 30,
        },
    }
}


export default function Project_Section() {

  return (
    <>
        <section className="project-style2">
            <div className="container">
                <div className="project-style2__top">
                    <div className="sec-title sec-title-animation animation-style2">
                        <div className="sub-title">
                            <div className="icon">
                                <i className="icon-hat"></i>
                            </div>
                            <h4>Projects</h4>
                        </div>
                        <h2 className="title-animation">Exploring Our Farm Projects</h2>
                    </div>
                    <div className="project-style2__top-btn">
                        <Link href="/project-1">
                            <i className="icon-arrow"></i>
                            View More Projects
                        </Link>
                    </div>
                </div>
            </div>
            <div className="auto-container">
                <div className="project-style2__inner">
                    <Swiper {...swiperOptions} className="project-style2-carousel">
                        <SwiperSlide>
                            <div className="single-project-style2">
                                <div className="single-project-style2__img">
                                    <Image src="/assets/images/projects/project-v2-1.jpg" alt="Image" width={370} height={400} priority />
                                    <div className="single-project-style2__img-category">
                                        <span>Farm Life</span>
                                    </div>
                                    <div className="single-project-style2__img-content">
                                        <div className="single-project-style2__img-content-left">
                                            <h3><Link href="/project-details">Healthy Hatch <br />Initiative</Link></h3>
                                        </div>
                                        <div className="single-project-style2__img-content-right">
                                            <Link href="/project-details">
                                                <i className="icon-arrow"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-project-style2">
                                <div className="single-project-style2__img">
                                    <Image src="/assets/images/projects/project-v2-2.jpg" alt="Image" width={370} height={400} priority />
                                    <div className="single-project-style2__img-category">
                                        <span>Farm Life</span>
                                    </div>
                                    <div className="single-project-style2__img-content">
                                        <div className="single-project-style2__img-content-left">
                                            <h3><Link href="/project-details">Healthy Hatch <br />Initiative</Link></h3>
                                        </div>
                                        <div className="single-project-style2__img-content-right">
                                            <Link href="/project-details">
                                                <i className="icon-arrow"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-project-style2">
                                <div className="single-project-style2__img">
                                    <Image src="/assets/images/projects/project-v2-3.jpg" alt="Image" width={370} height={400} priority />
                                    <div className="single-project-style2__img-category">
                                        <span>Farm Life</span>
                                    </div>
                                    <div className="single-project-style2__img-content">
                                        <div className="single-project-style2__img-content-left">
                                            <h3><Link href="/project-details">Healthy Hatch <br />Initiative</Link></h3>
                                        </div>
                                        <div className="single-project-style2__img-content-right">
                                            <Link href="/project-details">
                                                <i className="icon-arrow"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-project-style2">
                                <div className="single-project-style2__img">
                                    <Image src="/assets/images/projects/project-v2-4.jpg" alt="Image" width={370} height={400} priority />
                                    <div className="single-project-style2__img-category">
                                        <span>Farm Life</span>
                                    </div>
                                    <div className="single-project-style2__img-content">
                                        <div className="single-project-style2__img-content-left">
                                            <h3><Link href="/project-details">Healthy Hatch <br />Initiative</Link></h3>
                                        </div>
                                        <div className="single-project-style2__img-content-right">
                                            <Link href="/project-details">
                                                <i className="icon-arrow"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-project-style2">
                                <div className="single-project-style2__img">
                                    <Image src="/assets/images/projects/project-v2-5.jpg" alt="Image" width={370} height={400} priority />
                                    <div className="single-project-style2__img-category">
                                        <span>Farm Life</span>
                                    </div>
                                    <div className="single-project-style2__img-content">
                                        <div className="single-project-style2__img-content-left">
                                            <h3><Link href="/project-details">Healthy Hatch <br />Initiative</Link></h3>
                                        </div>
                                        <div className="single-project-style2__img-content-right">
                                            <Link href="/project-details">
                                                <i className="icon-arrow"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-project-style2">
                                <div className="single-project-style2__img">
                                    <Image src="/assets/images/projects/project-v2-1.jpg" alt="Image" width={370} height={400} priority />
                                    <div className="single-project-style2__img-category">
                                        <span>Farm Life</span>
                                    </div>
                                    <div className="single-project-style2__img-content">
                                        <div className="single-project-style2__img-content-left">
                                            <h3><Link href="/project-details">Healthy Hatch <br />Initiative</Link></h3>
                                        </div>
                                        <div className="single-project-style2__img-content-right">
                                            <Link href="/project-details">
                                                <i className="icon-arrow"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-project-style2">
                                <div className="single-project-style2__img">
                                    <Image src="/assets/images/projects/project-v2-2.jpg" alt="Image" width={370} height={400} priority />
                                    <div className="single-project-style2__img-category">
                                        <span>Farm Life</span>
                                    </div>
                                    <div className="single-project-style2__img-content">
                                        <div className="single-project-style2__img-content-left">
                                            <h3><Link href="/project-details">Healthy Hatch <br />Initiative</Link></h3>
                                        </div>
                                        <div className="single-project-style2__img-content-right">
                                            <Link href="/project-details">
                                                <i className="icon-arrow"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-project-style2">
                                <div className="single-project-style2__img">
                                    <Image src="/assets/images/projects/project-v2-3.jpg" alt="Image" width={370} height={400} priority />
                                    <div className="single-project-style2__img-category">
                                        <span>Farm Life</span>
                                    </div>
                                    <div className="single-project-style2__img-content">
                                        <div className="single-project-style2__img-content-left">
                                            <h3><Link href="/project-details">Healthy Hatch <br />Initiative</Link></h3>
                                        </div>
                                        <div className="single-project-style2__img-content-right">
                                            <Link href="/project-details">
                                                <i className="icon-arrow"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-project-style2">
                                <div className="single-project-style2__img">
                                    <Image src="/assets/images/projects/project-v2-4.jpg" alt="Image" width={370} height={400} priority />
                                    <div className="single-project-style2__img-category">
                                        <span>Farm Life</span>
                                    </div>
                                    <div className="single-project-style2__img-content">
                                        <div className="single-project-style2__img-content-left">
                                            <h3><Link href="/project-details">Healthy Hatch <br />Initiative</Link></h3>
                                        </div>
                                        <div className="single-project-style2__img-content-right">
                                            <Link href="/project-details">
                                                <i className="icon-arrow"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-project-style2">
                                <div className="single-project-style2__img">
                                    <Image src="/assets/images/projects/project-v2-5.jpg" alt="Image" width={370} height={400} priority />
                                    <div className="single-project-style2__img-category">
                                        <span>Farm Life</span>
                                    </div>
                                    <div className="single-project-style2__img-content">
                                        <div className="single-project-style2__img-content-left">
                                            <h3><Link href="/project-details">Healthy Hatch <br />Initiative</Link></h3>
                                        </div>
                                        <div className="single-project-style2__img-content-right">
                                            <Link href="/project-details">
                                                <i className="icon-arrow"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    </Swiper>
                    <div className="swiper-counter">
                        <div className="swiper-pagination"></div>
                        <div id="total">10</div>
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