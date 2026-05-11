
import Image from "next/image";
import Link from "next/link"

export default function Footer3() {

    return (
        <>
        
            <footer className="footer-style3">
            <div className="footer-main-style3">
                <div className="container">
                    <div className="row">
                        
                        <div className="col-xl-3 col-lg-6 col-md-6 single-widget">
                            <div className="single-footer-widget-style3">
                                <div className="footer-widget-style3-estimate">
                                    <div className="footer-widget-style3-estimate__icon">
                                        <div className="footer-widget-style3-estimate__icon-bg"
                                            style={{ backgroundImage: "url(/assets/images/backgrounds/footer-v3-icon__bg.png)" }}>
                                        </div>
                                        <Image src="/assets/images/icon/icon-estimate-1.png" alt="Icon" width={165} height={175} priority />
                                    </div>
                                    <div className="footer-widget-style3-estimate__text">
                                        <h3>Get a Quick and Custom Quote for Your Needs!</h3>
                                        <p>Great Deals on Bulk Orders.</p>
                                    </div>
                                    <div className="footer-widget-style3-estimate__btn">
                                        <Link className="btn-one" href="/contact">
                                            <i className="icon-arrow"></i>
                                            <span className="txt">Free Estimate</span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="col-xl-3 col-lg-6 col-md-6 single-widget">
                            <div className="single-footer-widget-style3">
                                <div className="title">
                                    <h3>Products</h3>
                                    <div className="border-dot"></div>
                                </div>
                                <div className="footer-widget-useful-links-style3">
                                    <ul>
                                        <li>
                                            <Link href="/service-single-1-fresh-produce">
                                                <i className="icon-corn"></i>
                                                Fresh Produce
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/service-single-2-dairy-products">
                                                <i className="icon-corn"></i>
                                                Dairy Products
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/service-single-3-livestock">
                                                <i className="icon-corn"></i>
                                                Livestock Products
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/service-single-4-poultry-eggs">
                                                <i className="icon-corn"></i>
                                                Organic Farming
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/service-single-5-grains-cereals">
                                                <i className="icon-corn"></i>
                                                Grains & Cereals
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/service-single-4-poultry-eggs">
                                                <i className="icon-corn"></i>
                                                Poultry
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/service-single-6-herbs-spices">
                                                <i className="icon-corn"></i>
                                                Herbs & Spices
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        
                        <div className="col-xl-3 col-lg-6 col-md-6 single-widget">
                            <div className="single-footer-widget-style3">
                                <div className="title">
                                    <h3>Useful Links</h3>
                                    <div className="border-dot"></div>
                                </div>
                                <div className="footer-widget-useful-links-style3">
                                    <ul>
                                        <li>
                                            <Link href="/about">
                                                <i className="icon-corn"></i>
                                                About Us
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/contact">
                                                <i className="icon-corn"></i>
                                                Customer Support
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/team">
                                                <i className="icon-corn"></i>
                                                Meet Our Farmers
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/blog-1">
                                                <i className="icon-corn"></i>
                                                News Updates
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/services">
                                                <i className="icon-corn"></i>
                                                Product & Services
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/shop">
                                                <i className="icon-corn"></i>
                                                Shop Now
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/services">
                                                <i className="icon-corn"></i>
                                                Farm Activities
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        
                        <div className="col-xl-3 col-lg-6 col-md-6 single-widget">
                            <div className="single-footer-widget-style3">
                                <div className="title">
                                    <h3>Contact Us</h3>
                                    <div className="border-dot"></div>
                                </div>
                                <ul className="footer-widget-style3-contact">
                                    <li>
                                        <div className="icon">
                                            <div className="inner">
                                                <i className="icon-mail"></i>
                                            </div>
                                        </div>
                                        <div className="text">
                                            <h4>Email</h4>
                                            <p><Link href="mailto:support@farmland.com">support@farmland.com</Link></p>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="icon">
                                            <div className="inner">
                                                <i className="icon-map-point"></i>
                                            </div>
                                        </div>
                                        <div className="text">
                                            <h4>Address</h4>
                                            <p>44 Farm Lane Brisbane, QLD 4000</p>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="icon">
                                            <div className="inner">
                                                <i className="icon-alarm-clock"></i>
                                            </div>
                                        </div>
                                        <div className="text">
                                            <h4>Farm Hours</h4>
                                            <p>Mon - Sat:</p>
                                            <p>8.00am to 5.30pm</p>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            

            <div className="footer-maiddle">
                <div className="container">
                    <div className="footer-maiddle__content">
                        <div className="footer-logo-style3">
                            <Link href="/index-3">
                                <Image src="/assets/images/resources/footer-1-logo-1.png" alt="Logo" width={221} height={42} priority />
                            </Link>
                        </div>
                        <div className="footer-maiddle__phn">
                            <div className="footer-maiddle__phn-icon">
                                <div className="footer-maiddle__phn-icon-inner">
                                    <i className="icon-incoming-call"></i>
                                </div>
                            </div>
                            <div className="footer-maiddle__phn-text">
                                <p>Let&apos;s Talk</p>
                                <Link href="tel:80045678901">+800 45 6789 01</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            

            <div className="footer-bottom-style3">
                <div className=" container">
                    <div className="footer-bottom-style3-inner">
                        <div className="copyright-text-style3">
                            <p>Copyrights &copy; {new Date().getFullYear()} <Link href="/index-3">Farmland.</Link> All <br />Rights Reserved.</p>
                        </div>
                        <div className="footer-social-link-style1">
                            <ul>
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
                        <div className="footer-menu-style3">
                            <ul className="clearfix">
                                <li>
                                    <Link href="/about">Terms & Conditions</Link>
                                </li>
                                <li>
                                    <Link href="/about">Return Policy</Link>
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
