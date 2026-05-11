"use client";
import { useState } from "react";
import CountUp from "react-countup";
import Layout from "@/components/layout/Layout";
import Image from "next/image";
import Link from "next/link";

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Project_Section from "@/components/sections/home1/Project";
import Testimonials_Section from "@/components/sections/home1/Testimonials";

export default function About_Page() {

    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);

    // Collect all lightbox images in one array
    const slides = [
        { src: "/assets/images/projects/project-v3-1.jpg" },
        { src: "/assets/images/projects/project-v3-2.jpg" },
        { src: "/assets/images/projects/project-v3-3.jpg" },
        { src: "/assets/images/projects/project-v3-4.jpg" },
    ];

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="About Us" breadcrumbTitleTwo="About Our Farm">
                <section className="about-style5">
                    <div className="about-style5__shape-2">
                        <Image src="/assets/images/shapes/about-style5-shape-2.png" alt="Shape" width={801} height={650} priority />
                    </div>
                    <div className="section-bottom-shape"
                        style={{ backgroundImage: "url(/assets/images/shapes/section-bottom-shape-2.jpg)" }}></div>
                    <div className="container">
                        <div className="row">
                            <div className="col-xl-6 col-lg-6">
                                <div className="about-style5__left">
                                    <div className="sec-title sec-title-animation animation-style2">
                                        <div className="sub-title">
                                            <div className="icon">
                                                <i className="icon-hat"></i>
                                            </div>
                                            <h4>About Us</h4>
                                        </div>
                                        <h2 className="title-animation">Better Farming,
                                            Better Future Together</h2>
                                    </div>
                                    <p className="about-style5__text-1">For over 40 years, we&apos;ve believed that exceptional food
                                        begins with exceptional farming. Our commitment to sustainable, eco-conscious practices
                                        ensures every crop is nurtured with care.
                                    </p>
                                    <p className="about-style5__text-2">Growing naturally and full of flavor. With a deep respect
                                        for the environment, we focus on innovative farming techniques that benefit both our
                                        land and the communities we serve. By choosing our farm, you&apos;re not only enjoying fresh,
                                        quality produce, but you&apos;re also supporting a healthier planet and a brighter future for
                                        all. Join us in cultivating a more sustainable tomorrow.
                                    </p>
                                    <ul className="about-style5__counter">
                                        <li>
                                            <div className="about-style5__counter-single">
                                                <div className="about-style5__counter-count">
                                                    <h2 className="odometer"><CountUp end={300} duration={2.5} /></h2>
                                                    <span className="last">k</span>
                                                </div>
                                                <p className="about-style5__counter-text">Tons of Harvest</p>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="about-style5__counter-single">
                                                <div className="about-style5__counter-count">
                                                    <h2 className="odometer"><CountUp end={200} duration={2.5} /></h2>
                                                    <span className="last">+</span>
                                                </div>
                                                <p className="about-style5__counter-text">Types of Products</p>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className="col-xl-6 col-lg-6">
                                <div className="about-style5__right">
                                    <div className="about-style5__img">
                                        <Image src="/assets/images/about/about-v5-1.jpg" alt="Image" width={520} height={595} priority />
                                        <div className="about-style5__shape-1">
                                            <Image src="/assets/images/shapes/about-style5-shape-1.png" alt="Image" width={125} height={175} priority />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="agriculture-skills">
                    <div className="agriculture-skills__shape-1">
                        <Image src="/assets/images/shapes/agriculture-skills-shape-1.png" alt="Image" width={256} height={421} priority />
                    </div>
                    <div className="section-bottom-shape"
                        style={{ backgroundImage: "url(/assets/images/shapes/section-bottom-shape-2.jpg)" }}></div>
                    <div className="container">
                        <div className="agriculture-skills__title-box">
                            <div className="agriculture-skills__title-box-bg"
                                style={{ backgroundImage: "url(/assets/images/resources/agriculture-skills-title-box-bg.png)" }}>
                            </div>
                            <h1 className="agriculture-skills__title">Farmland</h1>
                        </div>
                        <div className="row">
                            <div className="col-xl-6 col-lg-6">
                                <div className="agriculture-skills__left">
                                    <div className="agriculture-skills__img">
                                        <Image src="/assets/images/resources/agriculture-skills-img-1-1.jpg" alt="Image" width={570} height={570} priority />
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-6 col-lg-6">
                                <div className="agriculture-skills__right">
                                    <div className="sec-title-two sec-title-animation animation-style2">
                                        <div className="sub-title">
                                            <div className="icon">
                                                <Image src="/assets/images/icon/sec-title-two-icon.png" alt="Icon" width={81} height={15} priority />
                                            </div>
                                            <h4>Our Agriculture Skills</h4>
                                        </div>
                                        <h2 className="title-animation">Enhancing Growth with Expert Farming Technique</h2>
                                    </div>
                                    <p className="agriculture-skills__text">Our unwavering commitment to the environment and our
                                        community drives us to continually refine our farming skills, improving not only our
                                        techniques but also the health and well-being of those who benefit from our fresh,
                                        sustainable produce.
                                    </p>
                                    <div className="progress-levels">
                                        
                                        <div className="progress-box wow">
                                            <div className="top">
                                                <h4>Organic Solutions</h4>
                                            </div>
                                            <div className="inner count-box">
                                                <div className="bar">
                                                    <div className="bar-innner">
                                                        <div className="bar-fill" data-percent="70">
                                                            <div className="skill-percent">
                                                                <span className="count-text" data-speed="3000"
                                                                    data-stop="70">0</span>
                                                                <span className="percent">%</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        

                                        <div className="progress-box wow">
                                            <div className="top">
                                                <h4>Quality Agriculture</h4>
                                            </div>
                                            <div className="inner count-box">
                                                <div className="bar">
                                                    <div className="bar-innner">
                                                        <div className="bar-fill" data-percent="90">
                                                            <div className="skill-percent">
                                                                <span className="count-text" data-speed="3000"
                                                                    data-stop="90">0</span>
                                                                <span className="percent">%</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="project-style3">
                    <div className="project-style3__top">
                        <div className="container">
                            <div className="row">
                                <div className="col-xl-6 col-lg-6">
                                    <div className="project-style3__top-left">
                                        <div className="sec-title sec-title-animation animation-style2">
                                            <div className="sub-title">
                                                <div className="icon">
                                                    <i className="icon-hat"></i>
                                                </div>
                                                <h4>Welcome to Farmland Agriculture</h4>
                                            </div>
                                            <h2 className="title-animation">Providing The Finest Products To The Best Feed
                                                Suppliers.</h2>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-6 col-lg-6">
                                    <div className="project-style3__top-right">
                                        <p className="project-style3__top-text-1">Our farm has been dedicated to producing
                                            high-quality, organic crops that are as good for the earth as they are for you. We
                                            believe in sustainable farming practices that nurture the soil and promote
                                            biodiversity, ensuring that every harvest is fresh, nutritious, and full of flavor
                                            sustainable produce.</p>
                                        <p className="project-style3__top-text-2">Our commitment to the environment and our
                                            community drives us to innovate, improving not only our farming methods but also the
                                            lives of those who enjoy our produce</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="project-style3__bottom">
                        <div className="container">
                            <div className="row">
                                
                                <div className="col-xl-3 col-lg-6 col-md-6">
                                    <div className="project-style3__single">
                                        <div className="project-style3__img">
                                            <Image src="/assets/images/projects/project-v3-1.jpg" alt="Image" width={390} height={376} priority />
                                            <div className="project-style3__img-overlay-icon">
                                                <div onClick={() => { setIndex(0); setOpen(true); }} className="lightbox-image">
                                                    <i className="icon-arrow"></i>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                

                                <div className="col-xl-3 col-lg-6 col-md-6">
                                    <div className="project-style3__single">
                                        <div className="project-style3__img">
                                            <Image src="/assets/images/projects/project-v3-2.jpg" alt="Image" width={390} height={376} priority />
                                            <div className="project-style3__img-overlay-icon">
                                                <div onClick={() => { setIndex(1); setOpen(true); }} className="lightbox-image">
                                                    <i className="icon-arrow"></i>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                

                                <div className="col-xl-3 col-lg-6 col-md-6">
                                    <div className="project-style3__single">
                                        <div className="project-style3__img">
                                            <Image src="/assets/images/projects/project-v3-3.jpg" alt="Image" width={390} height={376} priority />
                                            <div className="project-style3__img-overlay-icon">
                                                <div onClick={() => { setIndex(2); setOpen(true); }} className="lightbox-image">
                                                    <i className="icon-arrow"></i>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                

                                <div className="col-xl-3 col-lg-6 col-md-6">
                                    <div className="project-style3__single">
                                        <div className="project-style3__img">
                                            <Image src="/assets/images/projects/project-v3-4.jpg" alt="Image" width={390} height={376} priority />
                                            <div className="project-style3__img-overlay-icon">
                                                <div onClick={() => { setIndex(3); setOpen(true); }} className="lightbox-image">
                                                    <i className="icon-arrow"></i>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <Lightbox
                        open={open}
                        index={index}
                        close={() => setOpen(false)}
                        slides={slides}
                    />
                </section>

                <section className="mission-vission-style1">
                    <div className="mission-vission-style1__bg"
                        style={{ backgroundImage: "url(/assets/images/shapes/mission-vission-style1__bg.jpg)" }}></div>
                    <div className="container">
                        <div className="row">
                            
                            <div className="col-xl-6 col-lg-6">
                                <div className="mission-vission-style1__single">
                                    <h4 className="mission-vission-style1__title">Our Mission</h4>
                                    <p className="mission-vission-style1__text">Our mission is to enhance Vietnam&apos;s agricultural
                                        products while ensuring sustainable values that align with international standards and
                                        unicornerss growth farming.</p>
                                </div>
                            </div>
                            

                            <div className="col-xl-6 col-lg-6">
                                <div className="mission-vission-style1__single">
                                    <h4 className="mission-vission-style1__title">Modern Agriculture</h4>
                                    <p className="mission-vission-style1__text">Farming is the practice of growing crops and raising
                                        livestock for food and other products. It sustains life and the economy using natural
                                        resources like soil, water, and sunlight.</p>
                                </div>
                            </div>
                            
                        </div>
                    </div>
                </section>

                <section className="history-style1">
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
                <Project_Section/>
                <Testimonials_Section/>
            </Layout>
        </div>
    )
}
