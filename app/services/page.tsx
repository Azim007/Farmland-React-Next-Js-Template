
import Layout from "@/components/layout/Layout";
import Image from "next/image";
import Link from "next/link";
import Project_Section from "@/components/sections/home1/Project";
import Testimonials_Section from "@/components/sections/home1/Testimonials";
import Pricing_Section from "@/components/sections/home2/Pricing";
import Faq_Section from "@/components/sections/home1/Faq";

export default function Services_Page() {

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="All Services" breadcrumbTitleTwo="Services">
                
                <section className="service-one">
                    <div className="service-one__shape">
                        <Image src="/assets/images/shapes/service-one__shape.png" alt="Shape" width={557} height={477} priority />
                    </div>
                    <div className="container">
                        <div className="row">

                            <div className="col-xl-5 col-lg-5">
                                <div className="service-one__img">
                                    <Image src="/assets/images/service/service-one-img1.jpg" alt="Image" width={470} height={595} priority />
                                    <div className="service-one__img-percent">
                                        <Image src="/assets/images/service/service-one-percent.png" alt="Percent" width={125} height={124} priority />
                                    </div>
                                </div>
                            </div>

                            <div className="col-xl-7 col-lg-7">
                                <div className="service-one__content">
                                    <div className="sec-title-two sec-title-animation animation-style2">
                                        <div className="sub-title">
                                            <div className="icon">
                                                <Image src="/assets/images/icon/sec-title-two-icon.png" alt="Icon" width={81} height={15} priority />
                                            </div>
                                            <h4>Our Dedication to Purity</h4>
                                        </div>
                                        <h2 className="title-animation">Dedicated to Providing Excellence in Service</h2>
                                    </div>
                                    <div className="service-one__content-text">
                                        <p>
                                            For over 40 years, we&apos;ve believed that exceptional food begins with exceptional
                                            farming. Our commitment to sustainable, eco-conscious practices ensures every crop
                                            is nurtured with care.
                                        </p>
                                        <p>
                                            Growing naturally and full of flavor. With a deep respect for the environment, we
                                            focus on innovative farming techniques that benefit both our land and the
                                            communities we serve. By choosing our farm, you&apos;re not only enjoying fresh, quality
                                            produce, but you&apos;re also supporting a healthier planet and a brighter future for
                                            all. Join us in cultivating a more sustainable tomorrow.
                                        </p>
                                    </div>
                                    <div className="service-one__content-btn">
                                        <Link className="btn-one" href="#">
                                            <i className="icon-arrow"></i>
                                            <span className="txt">View Shop Product</span>
                                        </Link>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>
                

                <section className="grown-with-care">
                    <div className="container">
                        <div className="sec-title-two sec-title-animation animation-style2 text-center">
                            <div className="sub-title">
                                <div className="icon">
                                    <Image src="/assets/images/icon/sec-title-two-icon.png" alt="Image" width={81} height={15} priority />
                                </div>
                                <h4>Grown with Care</h4>
                            </div>
                            <h2 className="title-animation">World-Class Products</h2>
                        </div>

                        <div className="row">
                            
                            <div className="col-xl-4">
                                <div className="single-grown-with-care">
                                    <div className="single-grown-with-care__icon">
                                        <Image src="/assets/images/icon/grown-with-care__icon-1.png" alt="Icon" width={66} height={66} priority />
                                    </div>
                                    <div className="single-grown-with-care__content">
                                        <h3><Link href="#">Efficient Agra Machines</Link></h3>
                                        <p>Enhancing Farming Productivity with Advanced Machinery.</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="col-xl-4">
                                <div className="single-grown-with-care">
                                    <div className="single-grown-with-care__icon">
                                        <Image src="/assets/images/icon/grown-with-care__icon-2.png" alt="Icon" width={66} height={66} priority />
                                    </div>
                                    <div className="single-grown-with-care__content">
                                        <h3><Link href="#">Golden Fields of Wheat</Link></h3>
                                        <p>Nature&apos;s Bounty, Harvested with Great Care and Dedication.</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="col-xl-4">
                                <div className="single-grown-with-care">
                                    <div className="single-grown-with-care__icon">
                                        <Image src="/assets/images/icon/grown-with-care__icon-3.png" alt="Icon" width={66} height={66} priority />
                                    </div>
                                    <div className="single-grown-with-care__content">
                                        <h3><Link href="#">Feeding Generations</Link></h3>
                                        <p>Sustaining Lives with Healthy, and Nutritious Harvests Daily.</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="col-xl-4">
                                <div className="single-grown-with-care">
                                    <div className="single-grown-with-care__icon">
                                        <Image src="/assets/images/icon/grown-with-care__icon-4.png" alt="Icon" width={66} height={66} priority />
                                    </div>
                                    <div className="single-grown-with-care__content">
                                        <h3><Link href="#">Pure Vegetables Sweet</Link></h3>
                                        <p>Grown with Care, Packed with Freshness and Flavor.</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="col-xl-4">
                                <div className="single-grown-with-care">
                                    <div className="single-grown-with-care__icon">
                                        <Image src="/assets/images/icon/grown-with-care__icon-5.png" alt="Icon" width={66} height={66} priority />
                                    </div>
                                    <div className="single-grown-with-care__content">
                                        <h3><Link href="#">Healthy Livestock</Link></h3>
                                        <p>Nurtured with Care for Strong Healthy, Productive Farms.</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="col-xl-4">
                                <div className="single-grown-with-care">
                                    <div className="single-grown-with-care__icon">
                                        <Image src="/assets/images/icon/grown-with-care__icon-6.png" alt="Icon" width={66} height={66} priority />
                                    </div>
                                    <div className="single-grown-with-care__content">
                                        <h3><Link href="#">Best Sesame Harvest</Link></h3>
                                        <p>Carefully Grown, Packed with Nutrients and Natural Flavor.</p>
                                    </div>
                                </div>
                            </div>

                        </div>

                        <div className="grown-with-care__btn">
                            <Link className="btn-one" href="#">
                                <i className="icon-arrow"></i>
                                <span className="txt">All Products</span>
                            </Link>
                        </div>

                    </div>
                </section>
                
                <section className="service-two">
                    <div className="container">
                        <div className="service-two__big-title">
                            <h2>Farmland</h2>
                        </div>
                        <div className="row">


                            <div className="col-xl-3">
                                <div className="single-service-two">
                                    <div className="single-service-two__img">
                                        <Image src="/assets/images/service/service-two__img-1.jpg" alt="Image" width={325} height={410} priority />
                                        <div className="single-service-two__img-category">
                                            <h6>Cereals</h6>
                                            <div className="single-service-two__img-category-img">
                                                <Image src="/assets/images/shapes/single-service-two__shape.png" alt="Shape" width={36} height={15} priority />
                                            </div>
                                        </div>
                                        <div className="single-service-two__img-overlay-title">
                                            <h2>Cereals</h2>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="col-xl-3">
                                <div className="single-service-two">
                                    <div className="single-service-two__img">
                                        <Image src="/assets/images/service/service-two__img-2.jpg" alt="Image" width={325} height={410} priority />
                                        <div className="single-service-two__img-category">
                                            <h6>Gardening</h6>
                                            <div className="single-service-two__img-category-img">
                                                <Image src="/assets/images/shapes/single-service-two__shape.png" alt="Shape" width={36} height={15} priority />
                                            </div>
                                        </div>
                                        <div className="single-service-two__img-overlay-title">
                                            <h2>Garden</h2>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="col-xl-3">
                                <div className="single-service-two">
                                    <div className="single-service-two__img">
                                        <Image src="/assets/images/service/service-two__img-3.jpg" alt="Image" width={325} height={410} priority />
                                        <div className="single-service-two__img-category">
                                            <h6>Livestock</h6>
                                            <div className="single-service-two__img-category-img">
                                                <Image src="/assets/images/shapes/single-service-two__shape.png" alt="Shape" width={36} height={15} priority />
                                            </div>
                                        </div>
                                        <div className="single-service-two__img-overlay-title">
                                            <h2>Stock</h2>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="col-xl-3">
                                <div className="single-service-two">
                                    <div className="single-service-two__img">
                                        <Image src="/assets/images/service/service-two__img-4.jpg" alt="Image" width={325} height={410} priority />
                                        <div className="single-service-two__img-category">
                                            <h6>Vegetables & Fruits</h6>
                                            <div className="single-service-two__img-category-img">
                                                <Image src="/assets/images/shapes/single-service-two__shape.png" alt="Shape" width={36} height={15} priority />
                                            </div>
                                        </div>
                                        <div className="single-service-two__img-overlay-title">
                                            <h2>Vegas</h2>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                <Pricing_Section/>
                <Testimonials_Section/>
                <Project_Section/>
                <Faq_Section/>
            </Layout>
        </div>
    )
}
