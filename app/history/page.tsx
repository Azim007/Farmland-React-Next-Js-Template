"use client";
import CountUp from "react-countup";
import Layout from "@/components/layout/Layout";
import Image from "next/image";
import Link from "next/link";

export default function History_Page() {

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Our History" breadcrumbTitleTwo="History">

                <section className="mission-statement-style1">
                    <div className="container">
                        <div className="mission-statement-style1__inner">
                            <div className="mission-statement-style1__content text-center">
                                <h2>Mission Statement</h2>
                                <p>Founded in 1963, Feast of Fields became Canada&apos;s top local food event. It connects
                                    communities with farmers, chefs, and <br />artisans, turning each farm into a harvest
                                    festival.
                                </p>
                            </div>
                            <div className="row">
                                
                                <div className="col-xl-6 col-lg-6">
                                    <div className="single-mission-statement-style1">
                                        <div className="single-mission-statement-style1__img">
                                            <Image src="/assets/images/resources/mission-statement-v1-1.jpg" alt="Image" width={571} height={348} priority />
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="col-xl-6 col-lg-6">
                                    <div className="single-mission-statement-style1">
                                        <div className="single-mission-statement-style1__img">
                                            <Image src="/assets/images/resources/mission-statement-v1-2.jpg" alt="Image" width={571} height={348} priority />
                                        </div>
                                    </div>
                                </div>


                            </div>
                        </div>
                    </div>
                </section>

                <section className="company-history">
                    <div className="company-history__bg"
                        style={{ backgroundImage: "url(/assets/images/shapes/company-history__bg.jpg)" }}>
                        <div className="section-top-shape"
                            style={{ backgroundImage: "url(/assets/images/shapes/section-top-shape.png)" }}></div>
                        <div className="section-bottom-shape"
                            style={{ backgroundImage: "url(/assets/images/shapes/section-bottom-shape.png)" }}></div>
                    </div>
                    <div className="container">
                        <div className="company-history__content">
                            <ul className="clearfix">

                                <li>
                                    <div className="single-company-history-box">
                                        <div className="row">
                                            <div className="col-xl-5 col-lg-5 col-md-5">
                                                <div className="img-box">
                                                    <Image src="/assets/images/resources/company-history-1.jpg" alt="Image" width={570} height={330} priority />
                                                </div>
                                            </div>
                                            <div className="col-xl-2 col-lg-2 col-md-2">
                                                <div className="date-box">
                                                    <h2>1903</h2>
                                                </div>
                                            </div>
                                            <div className="col-xl-5 col-lg-5 col-md-5">
                                                <div className="text-box">
                                                    <h3>The Inception</h3>
                                                    <p>
                                                        For decades, he nurtured the land with dedication, passing down timeless
                                                        farming wisdom through generations. From sunrise to sunset, his hands
                                                        shaped the fields, cultivating not just crops but a legacy of hard work,
                                                        resilience, and respect for nature.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                

                                <li>
                                    <div className="single-company-history-box">
                                        <div className="row">
                                            <div className="col-xl-5 col-lg-5 col-md-5">
                                                <div className="img-box">
                                                    <Image src="/assets/images/resources/company-history-2.jpg" alt="Image" width={570} height={330} priority />
                                                </div>
                                            </div>
                                            <div className="col-xl-2 col-lg-2 col-md-2">
                                                <div className="date-box">
                                                    <h2>1907</h2>
                                                </div>
                                            </div>
                                            <div className="col-xl-5 col-lg-5 col-md-5">
                                                <div className="text-box">
                                                    <h3>Townline Farms Growing Fresh</h3>
                                                    <p>
                                                        For generations, Townline Farms has been rooted in dedication, growing
                                                        fresh, quality produce with care and tradition. Through changing
                                                        seasons, our blending time-honored techniques with innovation.
                                                        More than just a farm, we are a legacy of hard work.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                

                                <li>
                                    <div className="single-company-history-box">
                                        <div className="row">
                                            <div className="col-xl-5 col-lg-5 col-md-5">
                                                <div className="img-box">
                                                    <Image src="/assets/images/resources/company-history-3.jpg" alt="Image" width={570} height={330} priority />
                                                </div>
                                            </div>
                                            <div className="col-xl-2 col-lg-2 col-md-2">
                                                <div className="date-box">
                                                    <h2>1973</h2>
                                                </div>
                                            </div>
                                            <div className="col-xl-5 col-lg-5 col-md-5">
                                                <div className="text-box">
                                                    <h3>Pure Harvest Cultivating Freshness</h3>
                                                    <p>
                                                        Pure Harvest has been cultivating freshness with passion, dedication,
                                                        and care. Rooted in tradition and innovation, our farmers nurture the
                                                        land, ensuring our unwavering commitment to
                                                        quality, sustainability, and nature&apos;s purest bounty for communities to
                                                        enjoy.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                

                                <li>
                                    <div className="single-company-history-box">
                                        <div className="row">
                                            <div className="col-xl-5 col-lg-5 col-md-5">
                                                <div className="img-box">
                                                    <Image src="/assets/images/resources/company-history-4.jpg" alt="Image" width={570} height={330} priority />
                                                </div>
                                            </div>
                                            <div className="col-xl-2 col-lg-2 col-md-2">
                                                <div className="date-box">
                                                    <h2>2010</h2>
                                                </div>
                                            </div>
                                            <div className="col-xl-5 col-lg-5 col-md-5">
                                                <div className="text-box">
                                                    <h3>Sunrise Fields Producing Naturally</h3>
                                                    <p>
                                                        Sunrise Fields has been producing naturally, guided by a deep respect
                                                        for the land. With a perfect blend, our
                                                        farmers carefully nurture each crop, ensuring every harvest embodies our
                                                        commitment to sustainability, purity, and quality for a healthier
                                                        future.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                

                                <li>
                                    <div className="single-company-history-box">
                                        <div className="row">
                                            <div className="col-xl-5 col-lg-5 col-md-5">
                                                <div className="img-box">
                                                    <Image src="/assets/images/resources/company-history-5.jpg" alt="Image" width={570} height={330} priority />
                                                </div>
                                            </div>
                                            <div className="col-xl-2 col-lg-2 col-md-2">
                                                <div className="date-box">
                                                    <h2>2025</h2>
                                                </div>
                                            </div>
                                            <div className="col-xl-5 col-lg-5 col-md-5">
                                                <div className="text-box">
                                                    <h3>Harvest Valley Supplying Quality</h3>
                                                    <p>
                                                        Harvest Valley has been supplying quality produce with a focus on
                                                        sustainability and care. Our farmers cultivate the land with expertise,
                                                        blending time-honored to harvests that reflect
                                                        our dedication to excellence and the well-being of our communities.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </li>

                            </ul>
                        </div>
                    </div>
                </section>

                <section className="history-style1 margin-b-120">
                    <div className="history-style1__shape">
                        <Image src="/assets/images/shapes/history-v1__shape1.png" alt="Image" width={350} height={576} priority />
                    </div>
                    <div className="history-style1__shape2">
                        <Image src="/assets/images/shapes/history-v1__shape2.png" alt="Image" width={674} height={656} priority />
                    </div>
                    <div className="container">
                        <div className="row">
                            <div className="col-xl-6 col-lg-6">
                                <div className="history-style1__content">
                                    <div className="sec-title-two sec-title-animation animation-style2">
                                        <div className="sub-title">
                                            <div className="icon">
                                                <Image src="/assets/images/icon/sec-title-two-icon.png" alt="Icon" width={81} height={15} priority />
                                            </div>
                                            <h4>Our History</h4>
                                        </div>
                                        <h2 className="title-animation">Important Historical Milestones Of Our Farm</h2>
                                    </div>
                                    <div className="history-style1__content-text">
                                        <p>Our history of commitment to the environment and community drives us to refine our
                                            farming skills, improving both our techniques and the well-being of those who enjoy
                                            our sustainable produce.</p>
                                    </div>
                                    <div className="history-style1__content-btn">
                                        <Link className="btn-one" href="#">
                                            <i className="icon-arrow"></i>
                                            <span className="txt">Read More</span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-6 col-lg-6">
                                <div className="history-style1__img">
                                    <div className="history-style1__img-inner">
                                        <Image src="/assets/images/resources/history-v1-1.jpg" alt="Image" width={660} height={470} priority />
                                    </div>
                                    <div className="history-style1__img-experience">
                                        <div className="history-style1__img-experience-bg"
                                            style={{ backgroundImage: "url(/assets/images/backgrounds/history-v1__experience-bg.png)" }}>
                                        </div>
                                        <div className="history-style1__img-experience-inner">
                                            <div className="history-style1__img-experience-title">
                                                <h2>60</h2>
                                            </div>
                                            <div className="history-style1__img-experience-text">
                                                <p>years of <br />experience</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="history-style1__img-acres">
                                        <div className="history-style1__img-acres-shape">
                                            <Image src="/assets/images/shapes/history-v1__shape3.png" alt="Shape" width={35} height={35} priority />
                                        </div>
                                        <div className="history-style1__img-acres-content">
                                            <div className="history-style1__img-acres-fact">
                                                <h2 className="odometer"><CountUp end={500} duration={2.5} /></h2>
                                            </div>
                                            <div className="history-style1__img-acres-icon">
                                                <i className="icon-farm"></i>
                                            </div>
                                            <div className="history-style1__img-acres-title">
                                                <h4>Acres of <br />Farm</h4>
                                            </div>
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
