
import Layout from "@/components/layout/Layout";
import Faq_Section from "@/components/sections/InnerPage/Faq";
import Image from "next/image";
import Link from "next/link";

export default function ServiceDetailsSeven_Page() {

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Natural Carrots" breadcrumbTitleThree="Services" breadcrumbTitleTwo="Natural Carrots">
                
                <section className="services-details">
                    <div className="container">
                        <div className="row">

                            <div className="col-xl-4 col-lg-5 order222">
                                <div className="sidebar-style1">
                                    
                                    <div className="sidebar-style1__single sidebar-style1__services">

                                        <div className="title-box">
                                            <div className="icon">
                                                <span className="icon-hat"></span>
                                            </div>
                                            <h3>Our Services</h3>
                                        </div>
                                        <ul className="sidebar-style1__services-list">
                                            <li>
                                                <Link href="/service-single-1-fresh-produce">Fresh Produce</Link>
                                            </li>
                                            <li><Link href="/service-single-2-dairy-products">Dairy Products</Link></li>
                                            <li><Link href="/service-single-3-livestock">Livestock</Link></li>
                                            <li><Link href="/service-single-4-poultry-eggs">Poultry & Eggs</Link></li>
                                            <li><Link href="/service-single-5-grains-cereals">Grains & Cereals</Link></li>
                                            <li><Link href="/service-single-6-herbs-spices">Herbs & Spices</Link></li>
                                            <li className="active"><Link href="/service-single-7-natural-carrots">Natural Carrots</Link></li>
                                        </ul>
                                    </div>
                                    

                                    <div className="sidebar-style1__single sidebar-style1__recent-posts">
                                        <div className="title-box">
                                            <div className="icon">
                                                <span className="icon-hat"></span>
                                            </div>
                                            <h3>Recent Posts</h3>
                                        </div>
                                        <ul className="sidebar-style1__recent-posts-list">
                                            <li>
                                                <div className="img-box">
                                                    <Image src="/assets/images/sidebar/recent-post-img1.jpg" alt="Image" width={75} height={75} priority />
                                                    <div className="overlay-content">
                                                        <Link href="#"><i className="fa fa-link" aria-hidden="true"></i></Link>
                                                    </div>
                                                </div>
                                                <div className="text-box">
                                                    <p><span className="fa fa-solid fa-calendar-day"></span> 28 dec - 2024</p>
                                                    <h4><Link href="#">Growing naturally and<br /> full of flavor..</Link></h4>
                                                </div>
                                            </li>

                                            <li>
                                                <div className="img-box">
                                                    <Image src="/assets/images/sidebar/recent-post-img2.jpg" alt="Image" width={75} height={75} priority />
                                                    <div className="overlay-content">
                                                        <Link href="#"><i className="fa fa-link" aria-hidden="true"></i></Link>
                                                    </div>
                                                </div>
                                                <div className="text-box">
                                                    <p><span className="fa fa-solid fa-calendar-day"></span> 28 dec - 2024</p>
                                                    <h4><Link href="#">Naturally farmed, <br /> incredibly fresh..</Link></h4>
                                                </div>
                                            </li>

                                            <li>
                                                <div className="img-box">
                                                    <Image src="/assets/images/sidebar/recent-post-img3.jpg" alt="Image" width={75} height={75} priority />
                                                    <div className="overlay-content">
                                                        <Link href="#"><i className="fa fa-link" aria-hidden="true"></i></Link>
                                                    </div>
                                                </div>

                                                <div className="text-box">
                                                    <p><span className="fa fa-solid fa-calendar-day"></span> 28 dec - 2024</p>
                                                    <h4><Link href="#">Nature&apos;s best, <br /> farmfresh flavors..</Link></h4>
                                                </div>
                                            </li>

                                            <li>
                                                <div className="img-box">
                                                    <Image src="/assets/images/sidebar/recent-post-img4.jpg" alt="Image" width={75} height={75} priority />
                                                    <div className="overlay-content">
                                                        <Link href="#"><i className="fa fa-link" aria-hidden="true"></i></Link>
                                                    </div>
                                                </div>

                                                <div className="text-box">
                                                    <p><span className="fa fa-solid fa-calendar-day"></span> 28 dec - 2024</p>
                                                    <h4><Link href="#">Fresh from nature, <br /> full of goodness..</Link></h4>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                    

                                    <div className="sidebar-style1__single sidebar-style1__contact-info">
                                        <div className="sidebar-style1__contact-info-bg"
                                            style={{ backgroundImage: "url(/assets/images/sidebar/sidebar-contact-info-bg.jpg)" }}>
                                        </div>
                                        <div className="sidebar-style1__contact-info-inner">
                                            <div className="sidebar-style1__contact-info-icon">
                                                <span className="icon-incoming-call"></span>
                                            </div>
                                            <div className="sidebar-style1__contact-info-text">
                                                <p className="font"><Link href="tel:80045678901">+4800 45 678 900</Link></p>
                                                <p><Link href="mailto:yourmail@email.com">support@example.com</Link></p>
                                            </div>
                                            <div className="sidebar-style1__contact-info-btn">
                                                <Link className="btn-one" href="#">
                                                    <i className="icon-arrow"></i>
                                                    <span className="txt">Contact Us</span>
                                                </Link>
                                            </div>
                                        </div>

                                    </div>

                                </div>
                            </div>
                            

                            <div className="col-xl-8 col-lg-7 order111">
                                <div className="services-details__content">

                                    <div className="services-details__content-top">
                                        <div className="services-details__content-top-img">
                                            <Image src="/assets/images/service/services-details__img7.jpg" alt="Image" width={770} height={450} priority />
                                        </div>
                                        <div className="services-details__content-top-text">
                                            <h2>Why Choose Our Services</h2>
                                            <p>
                                                For over 40 years, we&apos;ve believed that exceptional food begins with exceptional
                                                farming. Our commitment to sustainable, eco-conscious practices ensures every
                                                crop is nurtured with care.
                                            </p>
                                            <p>
                                                Growing naturally and full of flavor. With a deep respect for the environment,
                                                we focus on innovative farming techniques that benefit both our land and the
                                                communities we serve. By choosing our farm, you&apos;re not only enjoying fresh,
                                                quality produce, but you&apos;re also supporting a healthier planet and a brighter
                                                future for all. Join us in cultivating a more sustainable tomorrow.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="services-details__content-process">
                                        <div className="services-details__content-process-text">
                                            <h3>Working Process</h3>
                                            <p>
                                                Our farming process begins with enriching the soil using sustainable methods,
                                                ensuring long-term fertility and healthy crops. We carefully select premium
                                                seeds, implement eco-friendly irrigation systems, and monitor growth with
                                                precision.
                                            </p>
                                        </div>
                                        <div className="row">
                                            <div className="col-xl-4">
                                                <div className="services-details__process-single">
                                                    <div className="services-details__process-single-shape">
                                                        <Image src="/assets/images/shapes/services-details__process-shape1.png" alt="Shape" width={46} height={25} priority />
                                                    </div>
                                                    <div className="services-details__process-img">
                                                        <Image src="/assets/images/service/services-details__process-img-1.jpg" alt="Image" width={224} height={218} priority />
                                                        <div className="services-details__process-img-count">
                                                            <div className="services-details__process-img-count-inner">
                                                                <span>01</span>
                                                            </div>
                                                        </div>
                                                        <div className="services-details__process-img-shape1">
                                                            <Image src="/assets/images/shapes/single-project-page-one__shape1.png" alt="Shape" width={36} height={83} priority />
                                                        </div>
                                                        <div className="services-details__process-img-shape2">
                                                            <Image src="/assets/images/shapes/single-project-page-one__shape2.png" alt="Shape" width={81} height={36} priority />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-xl-4">
                                                <div className="services-details__process-single">
                                                    <div className="services-details__process-single-shape">
                                                        <Image src="/assets/images/shapes/services-details__process-shape2.png" alt="Image" width={45} height={25} priority />
                                                    </div>
                                                    <div className="services-details__process-img">
                                                        <Image src="/assets/images/service/services-details__process-img-2.jpg" alt="Image" width={224} height={218} priority />
                                                        <div className="services-details__process-img-count">
                                                            <div className="services-details__process-img-count-inner">
                                                                <span>02</span>
                                                            </div>
                                                        </div>
                                                        <div className="services-details__process-img-shape1">
                                                            <Image src="/assets/images/shapes/single-project-page-one__shape1.png" alt="Shape" width={36} height={83} priority />
                                                        </div>
                                                        <div className="services-details__process-img-shape2">
                                                            <Image src="/assets/images/shapes/single-project-page-one__shape2.png" alt="Shape" width={81} height={36} priority />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-xl-4">
                                                <div className="services-details__process-single">
                                                    <div className="services-details__process-img">
                                                        <Image src="/assets/images/service/services-details__process-img-3.jpg" alt="Image" width={224} height={218} priority />
                                                        <div className="services-details__process-img-count">
                                                            <div className="services-details__process-img-count-inner">
                                                                <span>03</span>
                                                            </div>
                                                        </div>
                                                        <div className="services-details__process-img-shape1">
                                                            <Image src="/assets/images/shapes/single-project-page-one__shape1.png" alt="Shape" width={36} height={83} priority />
                                                        </div>
                                                        <div className="services-details__process-img-shape2">
                                                            <Image src="/assets/images/shapes/single-project-page-one__shape2.png" alt="Shape" width={81} height={36} priority />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                        </div>
                                    </div>

                                    <div className="services-details__content-list">
                                        <div className="row">
                                            <div className="col-xl-6">
                                                <div className="services-details__content-list-single">
                                                    <div className="services-details__content-list-title">
                                                        <h3>Services offered</h3>
                                                    </div>
                                                    <ul>
                                                        <li>
                                                            <div className="icon">
                                                                <span className="icon-check-mark"><span className="path1"></span><span
                                                                        className="path2"></span><span className="path3"></span><span
                                                                        className="path4"></span><span className="path5"></span><span
                                                                        className="path6"></span><span className="path7"></span></span>
                                                            </div>
                                                            <div className="text">
                                                                <p>Sustainable Farming Practices Consultation</p>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div className="icon">
                                                                <span className="icon-check-mark"><span className="path1"></span><span
                                                                        className="path2"></span><span className="path3"></span><span
                                                                        className="path4"></span><span className="path5"></span><span
                                                                        className="path6"></span><span className="path7"></span></span>
                                                            </div>
                                                            <div className="text">
                                                                <p>Advanced Irrigation System Installation</p>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div className="icon">
                                                                <span className="icon-check-mark"><span className="path1"></span><span
                                                                        className="path2"></span><span className="path3"></span><span
                                                                        className="path4"></span><span className="path5"></span><span
                                                                        className="path6"></span><span className="path7"></span></span>
                                                            </div>
                                                            <div className="text">
                                                                <p>Precision Agriculture Technology Services</p>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div className="icon">
                                                                <span className="icon-check-mark"><span className="path1"></span><span
                                                                        className="path2"></span><span className="path3"></span><span
                                                                        className="path4"></span><span className="path5"></span><span
                                                                        className="path6"></span><span className="path7"></span></span>
                                                            </div>
                                                            <div className="text">
                                                                <p>Organic Farming Consulting Services</p>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div className="icon">
                                                                <span className="icon-check-mark"><span className="path1"></span><span
                                                                        className="path2"></span><span className="path3"></span><span
                                                                        className="path4"></span><span className="path5"></span><span
                                                                        className="path6"></span><span className="path7"></span></span>
                                                            </div>
                                                            <div className="text">
                                                                <p>Custom Harvesting and Distribution</p>
                                                            </div>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>


                                            <div className="col-xl-6">
                                                <div className="services-details__content-list-single">
                                                    <div className="services-details__content-list-title">
                                                        <h3>Planing & Strategy</h3>
                                                    </div>
                                                    <ul>
                                                        <li>
                                                            <div className="icon">
                                                                <span className="icon-check-mark"><span className="path1"></span><span
                                                                        className="path2"></span><span className="path3"></span><span
                                                                        className="path4"></span><span className="path5"></span><span
                                                                        className="path6"></span><span className="path7"></span></span>
                                                            </div>
                                                            <div className="text">
                                                                <p>Precision Agriculture Strategy Development</p>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div className="icon">
                                                                <span className="icon-check-mark"><span className="path1"></span><span
                                                                        className="path2"></span><span className="path3"></span><span
                                                                        className="path4"></span><span className="path5"></span><span
                                                                        className="path6"></span><span className="path7"></span></span>
                                                            </div>
                                                            <div className="text">
                                                                <p>Long-Term Agricultural Strategy Development</p>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div className="icon">
                                                                <span className="icon-check-mark"><span className="path1"></span><span
                                                                        className="path2"></span><span className="path3"></span><span
                                                                        className="path4"></span><span className="path5"></span><span
                                                                        className="path6"></span><span className="path7"></span></span>
                                                            </div>
                                                            <div className="text">
                                                                <p>Optimized Irrigation System Strategies</p>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div className="icon">
                                                                <span className="icon-check-mark"><span className="path1"></span><span
                                                                        className="path2"></span><span className="path3"></span><span
                                                                        className="path4"></span><span className="path5"></span><span
                                                                        className="path6"></span><span className="path7"></span></span>
                                                            </div>
                                                            <div className="text">
                                                                <p>Farm Sustainability Planning Solutions</p>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div className="icon">
                                                                <span className="icon-check-mark"><span className="path1"></span><span
                                                                        className="path2"></span><span className="path3"></span><span
                                                                        className="path4"></span><span className="path5"></span><span
                                                                        className="path6"></span><span className="path7"></span></span>
                                                            </div>
                                                            <div className="text">
                                                                <p>Soil Health Improvement Strategies</p>
                                                            </div>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>

                                        </div>
                                    </div>

                                    <div className="services-details__faq">
                                        <div className="services-details__faq-title">
                                            <h2>Everything You Need to Know</h2>
                                        </div>
                                        <div className="services-details__faq-content">
                                            <Faq_Section/>
                                        </div>
                                    </div>

                                </div>
                            </div>


                        </div>
                    </div>
                </section>
                
            </Layout>
        </div>
    )
}
