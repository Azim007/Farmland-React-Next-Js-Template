
import Image from "next/image";
import Link from "next/link"

export default function Footer1() {
    return (
        <>
        
        <footer className="footer-style1">
            
            <div className="footer-main">
                <div className="container">
                    <div className="row">
                        
                        <div className="col-xl-3 col-lg-6 col-md-6 single-widget">
                            <div className="single-footer-widget">
                                <div className="single-footer-widget-about">
                                    <div className="footer-logo-style1">
                                        <Link href="/">
                                            <Image src="/assets/images/resources/footer-1-logo-1.png" alt="Logo" width={221} height={42} priority />
                                        </Link>
                                    </div>
                                    <div className="single-footer-widget-about-text">
                                        <p>Committed to Sustainable and Natural Farming for Future Generations.</p>
                                    </div>
                                    <div className="single-footer-widget-about-certification">
                                        <div className="footer-widget-about-certification-logo">
                                            <Link href="/">
                                                <Image src="/assets/images/footer/footer-v1-certification-logo.png" alt="Logo" width={100} height={101} priority />
                                            </Link>
                                        </div>
                                        <div className="footer-widget-about-certification-title">
                                            <h4>Global G.A.P Organic Certified Farm.</h4>
                                            <p>Year: 2018</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="col-xl-3 col-lg-6 col-md-6 single-widget">
                            <div className="single-footer-widget">
                                <div className="title">
                                    <h3>Products</h3>
                                    <div className="border-dot"></div>
                                </div>
                                <div className="footer-widget-useful-links">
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
                                    </ul>
                                </div>
                            </div>
                        </div>
                        
                        <div className="col-xl-3 col-lg-6 col-md-6 single-widget">
                            <div className="single-footer-widget">
                                <div className="title">
                                    <h3>Mobile App</h3>
                                    <div className="border-dot"></div>
                                </div>
                                <div className="footer-widget-mobile-app">
                                    <div className="footer-widget-mobile-app-text">
                                        <p>Farm updates, fresh produce, tours—all in hand!.</p>
                                    </div>
                                    <div className="footer-widget-mobile-app-bottom">
                                        <p>Join with 24k happy users.</p>
                                        <ul>
                                            <li>
                                                <div className="icon">
                                                    <Image src="/assets/images/icon/icon-app-store.png" alt="Icon" width={20} height={20} priority />
                                                </div>
                                                <div className="text">
                                                    <h4><Link href="/contact">App Store</Link></h4>
                                                    <p>iOS</p>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="icon">
                                                    <Image src="/assets/images/icon/icon-play-store.png" alt="Icon" width={20} height={21} priority />
                                                </div>
                                                <div className="text">
                                                    <h4><Link href="/contact">Play Store</Link></h4>
                                                    <p>Android</p>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="col-xl-3 col-lg-6 col-md-6 single-widget">
                            <div className="single-footer-widget">
                                <div className="title">
                                    <h3>Recent Post</h3>
                                    <div className="border-dot"></div>
                                </div>
                                <div className="footer-widget-blog-post">
                                    <ul className="footer-widget-blog-post-list">
                                        <li className="footer-widget-blog-post-single">
                                            <div className="footer-widget-blog-post-img">
                                                <Image src="/assets/images/footer/footer-v1-blog-post-1.jpg" alt="Image" width={70} height={70} priority />
                                            </div>
                                            <div className="footer-widget-blog-post-content">
                                                <div className="date">
                                                    <i className="fa fa-solid fa-calendar-day"></i>
                                                    <p>6 Jan - 2025</p>
                                                </div>
                                                <div className="title">
                                                    <h4>
                                                        <Link href="/blog-single">How to Choose the Best Farm Fresh
                                                            Produce.</Link>
                                                    </h4>
                                                </div>
                                            </div>
                                        </li>
                                        <li className="footer-widget-blog-post-single">
                                            <div className="footer-widget-blog-post-img">
                                                <Image src="/assets/images/footer/footer-v1-blog-post-2.jpg" alt="Image" width={70} height={70} priority />
                                            </div>
                                            <div className="footer-widget-blog-post-content">
                                                <div className="date">
                                                    <i className="fa fa-solid fa-calendar-day"></i>
                                                    <p>10 Dec - 2024</p>
                                                </div>
                                                <div className="title">
                                                    <h4>
                                                        <Link href="/blog-single">The Health Benefits of Eating Locally
                                                            Grown Food</Link>
                                                    </h4>
                                                </div>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            
            <div className="footer-bottom">
                <div className=" container">
                    <div className="footer-bottom-inner">
                        <div className="copyright-text">
                            <p>
                                Copyrights &copy; {new Date().getFullYear()} <Link href="/">Farmland.</Link> All Rights Reserved.
                            </p>
                        </div>
                        <div className="footer-menu">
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
