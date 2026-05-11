
'use client'
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import Image from "next/image";
import Link from "next/link"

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

export default function Footer4() {

    return (
        <>
        
        <footer className="footer-style4">
            <div className="footer-style4__shape-1">
                <Image src="/assets/images/shapes/footer-style4-shape-1.png" alt="Shape" width={410} height={450} priority />
            </div>
            <div className="footer-style4__shape-2">
                <Image src="/assets/images/shapes/footer-style4-shape-2.png" alt="Shape" width={410} height={450} priority />
            </div>
            
            <div className="footer-main-style4">
                <div className="container">
                    <div className="row">
                        

                        <div className="col-xl-6 single-widget">
                            <div className="single-footer-widget-style4 single-footer-widget-style4__about">
                                <div className="footer-widget-style4-about">
                                    <div className="footer-widget-style4__logo">
                                        <Link href="/index-4"><Image src="/assets/images/resources/footer-1-logo-1.png" alt="Logo" width={221} height={42} priority /></Link>
                                    </div>
                                    <div className="footer-widget-style4__seasonal-offer owl-nav-style-one">
                                        <h4 className="footer-widget-style4__seasonal-title">Exclusive Farm Deals! Grab Your <br /> Discount Now!</h4>

                                        <Swiper {...swiperOptions} className="footer-widget-style4__seasonal-offer-carousel">
                                            <SwiperSlide>
                                                <div className="footer-widget-style4__seasonal-offer-single">
                                                    <div className="footer-widget-style4__seasonal-offer-single-inner">
                                                        <div className="footer-widget-style4__seasonal-offer-shape-1">
                                                            <Image src="/assets/images/shapes/footer-widget-style4-seasonal-offer-shape-1.png" alt="Shape" width={380} height={152} priority />
                                                        </div>
                                                        <div className="content">
                                                            <p>Seasonal Offer</p>
                                                            <h4><span>Beetroot</span> Freshly Harvested.</h4>
                                                            <h5>Code: Farm20</h5>
                                                        </div>
                                                        <div className="discount-box">
                                                            <h2>20%</h2>
                                                            <h6>Discount</h6>
                                                        </div>
                                                    </div>
                                                </div>
                                            </SwiperSlide>
                                            <SwiperSlide>
                                                <div className="footer-widget-style4__seasonal-offer-single">
                                                    <div className="footer-widget-style4__seasonal-offer-single-inner">
                                                        <div className="footer-widget-style4__seasonal-offer-shape-1">
                                                            <Image src="/assets/images/shapes/footer-widget-style4-seasonal-offer-shape-1.png" alt="Shape" width={380} height={152} priority />
                                                        </div>
                                                        <div className="content">
                                                            <p>Seasonal Offer</p>
                                                            <h4><span>Carrot</span> Freshly Harvested.</h4>
                                                            <h5>Code: Farm20</h5>
                                                        </div>
                                                        <div className="discount-box">
                                                            <h2>20%</h2>
                                                            <h6>Discount</h6>
                                                        </div>
                                                    </div>
                                                </div>
                                            </SwiperSlide>
                                            <SwiperSlide>
                                                <div className="footer-widget-style4__seasonal-offer-single">
                                                    <div className="footer-widget-style4__seasonal-offer-single-inner">
                                                        <div className="footer-widget-style4__seasonal-offer-shape-1">
                                                            <Image src="/assets/images/shapes/footer-widget-style4-seasonal-offer-shape-1.png" alt="Shape" width={380} height={152} priority />
                                                        </div>
                                                        <div className="content">
                                                            <p>Seasonal Offer</p>
                                                            <h4><span>Corn</span> Freshly Harvested.</h4>
                                                            <h5>Code: Farm20</h5>
                                                        </div>
                                                        <div className="discount-box">
                                                            <h2>20%</h2>
                                                            <h6>Discount</h6>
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
                        

                        <div className="col-xl-3 col-lg-6 col-md-6 single-widget">
                            <div className="single-footer-widget-style4 single-footer-widget-style4__useful-links">
                                <div className="title">
                                    <h3>Products</h3>
                                    <div className="border-dot"></div>
                                </div>
                                <div className="footer-widget-useful-links-style4">
                                    <ul>
                                        <li>
                                            <Link href="#">
                                                <i className="icon-corn"></i>
                                                About Us
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="#">
                                                <i className="icon-corn"></i>
                                                Customer Support
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="#">
                                                <i className="icon-corn"></i>
                                                Meet Our Farmers
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="#">
                                                <i className="icon-corn"></i>
                                                News Updates
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="#">
                                                <i className="icon-corn"></i>
                                                Product & Services
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="#">
                                                <i className="icon-corn"></i>
                                                Shop Now
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="#">
                                                <i className="icon-corn"></i>
                                                Farm Activities
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        

                        <div className="col-xl-3 col-lg-6 col-md-6 single-widget">
                            <div className="single-footer-widget-style4 single-footer-widget-style4__newsletter">
                                <div className="title">
                                    <h3>Subscribe Us</h3>
                                    <div className="border-dot"></div>
                                </div>
                                <p className="single-footer-widget-style4__text">Subscribe for Special Discounts
                                    and Farm Updates!</p>
                                <form className="single-footer-widget-style4__newsletter-form">
                                    <div className="single-footer-widget-style4__newsletter-input">
                                        <input type="email" placeholder="Email add..." />
                                        <div className="single-footer-widget-style4__newsletter-input-icon">
                                            <span className="icon-mail"></span>
                                        </div>
                                    </div>
                                    <div className="checked-box">
                                        <input type="checkbox" name="skipper1" id="skipper" defaultChecked />
                                        <label htmlFor="skipper"><span></span>agree terms & conditions.</label>
                                    </div>
                                    <div className="single-footer-widget-style4__newsletter-btn">
                                        <button type="submit" className="btn-one">
                                            <i className="icon-arrow"></i>
                                            <span className="txt">Subscribe</span>
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            

            <div className="footer-style4-bottom">
                <div className=" container">
                    <div className="footer-style4-bottom-inner">
                        <div className="copyright-text">
                            <p>
                                Copyrights &copy; {new Date().getFullYear()} <Link href="/index-4">Farmland.</Link> All Rights Reserved.
                            </p>
                        </div>
                        <div className="footer-menu">
                            <ul className="clearfix">
                                <li>
                                    <Link href="#">Return Policy</Link>
                                </li>
                                <li>
                                    <Link href="#">Terms & Conditions</Link>
                                </li>
                                <li>
                                    <Link href="#">Shipping & Delivery.</Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>



        </footer>

        </>
    )
}
