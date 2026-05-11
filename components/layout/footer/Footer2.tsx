"use client";
import Image from "next/image";
import Link from "next/link"
import CustomSelect from "@/components/elements/CustomSelect";

export default function Footer2() {

    const options = [
        { value: "0", label: "Brisbane" },
        { value: "1", label: "California" },
        { value: "2", label: "New York" },
    ];

    const handleSelectChange = (value: string) => {
        console.log("Selected value:", value);
    };

    return (
        <>
        
            <footer className="footer-style2">
            <div className="footer-style2__shape"
                style={{ backgroundImage: "url(/assets/images/shapes/footer-v2__shape1.png)" }}>
            </div>
            <div className="footer-top-style1">
                <div className="container">
                    <div className="footer-top-style1__inner">
                        <div className="footer-top-style1__bg"
                            style={{ backgroundImage: "url(/assets/images/backgrounds/footer-v2-top__bg.jpg)" }}>
                        </div>
                        <div className="footer-top-style1__left">
                            <div className="footer-top-style1__left-form">
                                <div className="footer-top-style1__left-form-title">
                                    <h3>Subscribe Us</h3>
                                </div>
                                <form id="footer-top-style1__left-form" name="footer-top-style1_left-form" action="#"
                                    method="post">
                                    <div className="input-box">
                                        <div className="icon">
                                            <i className="icon-mail"></i>
                                        </div>
                                        <input type="email" name="email" placeholder="email add..." required />
                                    </div>
                                    <div className="btn-box">
                                        <button className="btn-one">
                                            <i className="icon-arrow"></i>
                                            <span className="txt">Subscribe</span>
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                        <div className="footer-top-style1__right">
                            <div className="footer-top-style1__right-title">
                                <h3>Stay Connect</h3>
                            </div>
                            <ul className="footer-top-style1__right-social">
                                <li>
                                    <Link href="https://www.youtube.com/">
                                        <i className="icon-youtube"></i>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="https://www.instagram.com/">
                                        <i className="icon-instagram-logo"></i>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="https://x.com/?lang=en">
                                        <i className="icon-twitter"></i>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="https://www.facebook.com/">
                                        <i className="icon-facebook"></i>
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="footer-main-style2">
                <div className="container">
                    <div className="row">
                        
                        <div className="col-xl-3 col-lg-3 col-md-6 single-widget">
                            <div className="single-footer-widget-style2">
                                <div className="title">
                                    <h3>Our Products</h3>
                                    <div className="border-dot"></div>
                                </div>
                                <div className="footer-widget-useful-links-style2">
                                    <ul>
                                        <li>
                                            <Link href="service-single-1-fresh-produce.html">
                                                Fresh Produce
                                                <i className="icon-arrow-3"></i>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="service-single-2-dairy-products.html">
                                                Dairy Products
                                                <i className="icon-arrow-3"></i>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="service-single-3-livestock.html">
                                                Livestock Products
                                                <i className="icon-arrow-3"></i>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="service-single-4-poultry-eggs.html">
                                                Organic Farming
                                                <i className="icon-arrow-3"></i>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="service-single-5-grains-cereals.html">
                                                Grains & Cereals
                                                <i className="icon-arrow-3"></i>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="service-single-4-poultry-eggs.html">
                                                Poultry
                                                <i className="icon-arrow-3"></i>
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                                <form id="footer-widget-style2__form" name="footer-widget-style2_form" action="#"
                                    method="post">
                                    <div className="footer-widget-style2__form-title">
                                        <h4>Service Locations</h4>
                                    </div>
                                    <CustomSelect
                                        options={options}
                                        placeholder="Select Address"
                                        onChange={handleSelectChange}
                                    />
                                </form>
                            </div>
                        </div>
                        
                        <div className="col-xl-6 col-lg-6 col-md-6 single-widget">
                            <div className="single-footer-widget-style2">
                                <div className="single-footer-widget-style2__inner">
                                    <div className="single-footer-widget-style2__bg"
                                        style={{ backgroundImage: "url(/assets/images/backgrounds/footer-v2__middle-bg.png)" }}>
                                    </div>
                                    <div className="footer-widget-style2__content">
                                        <div className="footer-widget-style2__content-bg"
                                            style={{ backgroundImage: "url(/assets/images/backgrounds/footer-v2__middle-bg2.png)" }}>
                                        </div>
                                        <div className="footer-logo-style2">
                                            <Link href="index.html">
                                                <Image src="/assets/images/resources/logo-1.png" alt="Logo" width={221} height={42} priority />
                                            </Link>
                                        </div>
                                        <div className="footer-widget-style2__content-inner">
                                            <div className="footer-widget-style2__content-title">
                                                <h4>44 Farm Lane, Brisbane, <br />QLD 4000.</h4>
                                            </div>
                                            <ul className="footer-widget-style2__content-list">
                                                <li>
                                                    <div className="left">
                                                        <p>Mon - Fri</p>
                                                        <div className="dot">:</div>
                                                    </div>
                                                    <div className="right">
                                                        <p>7am - 6pm</p>
                                                    </div>
                                                </li>
                                                <li>
                                                    <div className="left">
                                                        <p>Satday</p>
                                                        <div className="dot">:</div>
                                                    </div>
                                                    <div className="right">
                                                        <p>8am - 5.30pm</p>
                                                    </div>
                                                </li>
                                                <li>
                                                    <div className="left">
                                                        <p>Sunday</p>
                                                        <div className="dot">:</div>
                                                    </div>
                                                    <div className="right">
                                                        <p className="color">Closed</p>
                                                    </div>
                                                </li>
                                            </ul>
                                            <div className="footer-widget-style2__content-btn">
                                                <Link className="btn-one" href="#">
                                                    <i className="icon-arrow"></i>
                                                    <span className="txt">Send Message</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="col-xl-3 col-lg-3 col-md-12 single-widget">
                            <div className="single-footer-widget-style2">
                                <div className="title">
                                    <h3>Gallery</h3>
                                    <div className="border-dot"></div>
                                </div>
                                <div className="footer-widget-style2__gallery">
                                    <ul className="footer-widget-style2__gallery-list clearfix">
                                        <li>
                                            <div className="img-box">
                                                <Image src="/assets/images/footer/footer-v2__gallery1.jpg" alt="Image" width={80} height={80} priority />
                                            </div>
                                        </li>
                                        <li>
                                            <div className="img-box">
                                                <Image src="/assets/images/footer/footer-v2__gallery2.jpg" alt="Image" width={80} height={80} priority />
                                            </div>
                                        </li>
                                        <li>
                                            <div className="img-box">
                                                <Image src="/assets/images/footer/footer-v2__gallery3.jpg" alt="Image" width={80} height={80} priority />
                                            </div>
                                        </li>
                                        <li>
                                            <div className="img-box">
                                                <Image src="/assets/images/footer/footer-v2__gallery4.jpg" alt="Image" width={80} height={80} priority />
                                            </div>
                                        </li>
                                        <li>
                                            <div className="img-box">
                                                <Image src="/assets/images/footer/footer-v2__gallery5.jpg" alt="Image" width={80} height={80} priority />
                                            </div>
                                        </li>
                                        <li>
                                            <div className="img-box">
                                                <Image src="/assets/images/footer/footer-v2__gallery6.jpg" alt="Image" width={80} height={80} priority />
                                            </div>
                                        </li>
                                    </ul>
                                    <div className="footer-widget-style2__gallery-btn">
                                        <Link href="project-1.html">
                                            <i className="icon-arrow"></i>
                                            More From Galley
                                        </Link>
                                    </div>
                                    <div className="footer-widget-style2__gallery-card">
                                        <div className="inner-title">
                                            <h4>We Accept</h4>
                                        </div>
                                        <ul>
                                            <li>
                                                <Link href="#">
                                                    <Image src="/assets/images/resources/card-1.png" alt="Card" width={48} height={30} priority />
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="#">
                                                    <Image src="/assets/images/resources/card-2.png" alt="Card" width={48} height={30} priority />
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="#">
                                                    <Image src="/assets/images/resources/card-3.png" alt="Card" width={48} height={30} priority />
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="#">
                                                    <Image src="/assets/images/resources/card-4.png" alt="Card" width={48} height={30} priority />
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            
            <div className="footer-bottom-style2">
                <div className=" container">
                    <div className="footer-bottom-style2-inner">
                        <div className="copyright-text-style2">
                            <p>&copy; {new Date().getFullYear()} <Link href="/index-2">Farmland.</Link> All Rights Reserved.</p>
                        </div>
                        <div className="footer-menu-style2">
                            <ul className="clearfix">
                                <li>
                                    <Link href="/about">Return Policy</Link>
                                </li>
                                <li>
                                    <Link href="/about">Terms & Conditions</Link>
                                </li>
                                <li>
                                    <Link href="/about">Shipping & Delivery.</Link>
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
