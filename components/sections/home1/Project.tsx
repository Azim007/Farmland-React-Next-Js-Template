"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";


export default function Project_Section() {
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);

    // Collect all lightbox images in one array
    const slides = [
        { src: "/assets/images/projects/project-v1-1.jpg" },
        { src: "/assets/images/projects/project-v1-2.jpg" },
        { src: "/assets/images/projects/project-v1-3.jpg" },
        { src: "/assets/images/projects/project-v1-4.jpg" },
        { src: "/assets/images/projects/project-v1-5.jpg" },
    ];

  return (
    <>
        <section className="project-style1">
            <div className="container">
                <div className="sec-title withtext text-center sec-title-animation animation-style2">
                    <div className="sub-title">
                        <div className="icon">
                            <i className="icon-hat"></i>
                        </div>
                        <h4>Projects</h4>
                    </div>
                    <h2 className="title-animation">Exploring Our Farm Projects</h2>
                    <div className="text">
                        <p>Delivering sustainable, high-quality farming solutions with <br />innovation and care.</p>
                    </div>
                </div>
                <div className="row">

                    <div className="col-xl-6 col-lg-6 col-md-6">
                        <div className="single-project-style1">
                            <div className="single-project-style1__img">
                                <Image src="/assets/images/projects/project-v1-1.jpg" alt="Image" width={570} height={420} />
                                <div className="single-project-style1__img-category">
                                    <span>Farm Life</span>
                                </div>
                                <div className="single-project-style1__img-title">
                                    <h3><Link href="/project-details">Green Harvest Initiative</Link></h3>
                                </div>
                                <div className="single-project-style1__img-title-overlay">
                                    <h3><Link href="/project-details">Green Harvest Initiative</Link></h3>
                                    <p>Committed to Sustainable and Natural Farming for Future Generations.</p>
                                </div>
                                <div className="single-project-style1__img-icon">
                                    <div onClick={() => { setIndex(0); setOpen(true); }} className="lightbox-image">
                                        <i className="icon-arrow"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-xl-6 col-lg-6 col-md-6">
                        <div className="single-project-style1">
                            <div className="single-project-style1__img">
                                <Image src="/assets/images/projects/project-v1-2.jpg" alt="Image" width={570} height={420} />
                                <div className="single-project-style1__img-category">
                                    <span>Livestock</span>
                                </div>
                                <div className="single-project-style1__img-title">
                                    <h3><Link href="/project-details">Healthy Herd Initiative</Link></h3>
                                </div>
                                <div className="single-project-style1__img-title-overlay">
                                    <h3><Link href="/project-details">Healthy Herd Initiative</Link></h3>
                                    <p>Committed to Sustainable and Natural Farming for Future Generations.</p>
                                </div>
                                <div className="single-project-style1__img-icon">
                                    <div onClick={() => { setIndex(1); setOpen(true); }} className="lightbox-image">
                                        <i className="icon-arrow"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-xl-4 col-lg-6 col-md-6">
                        <div className="single-project-style1">
                            <div className="single-project-style1__img">
                                <Image src="/assets/images/projects/project-v1-3.jpg" alt="Image" width={370} height={270} />
                                <div className="single-project-style1__img-category">
                                    <span>Agro-Tourism</span>
                                </div>
                                <div className="single-project-style1__img-title">
                                    <h3><Link href="/project-details">Farmstay Retreat</Link></h3>
                                </div>
                                <div className="single-project-style1__img-title-overlay">
                                    <h3><Link href="/project-details">Farmstay Retreat</Link></h3>
                                    <p>Committed to Sustainable and Natural Farming for Future Generations.</p>
                                </div>
                                <div className="single-project-style1__img-icon">
                                    <div onClick={() => { setIndex(2); setOpen(true); }} className="lightbox-image">
                                        <i className="icon-arrow"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-xl-4 col-lg-6 col-md-6">
                        <div className="single-project-style1">
                            <div className="single-project-style1__img">
                                <Image src="/assets/images/projects/project-v1-4.jpg" alt="Image" width={370} height={270} />
                                <div className="single-project-style1__img-category">
                                    <span>Fruit & Vegetable</span>
                                </div>
                                <div className="single-project-style1__img-title">
                                    <h3><Link href="/project-details">Pure Produce Project</Link></h3>
                                </div>
                                <div className="single-project-style1__img-title-overlay">
                                    <h3><Link href="/project-details">Pure Produce Project</Link></h3>
                                    <p>Committed to Sustainable and Natural Farming for Future Generations.</p>
                                </div>
                                <div className="single-project-style1__img-icon">
                                    <div onClick={() => { setIndex(3); setOpen(true); }} className="lightbox-image">
                                        <i className="icon-arrow"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-xl-4 col-lg-6 col-md-6">
                        <div className="single-project-style1">
                            <div className="single-project-style1__img">
                                <Image src="/assets/images/projects/project-v1-5.jpg" alt="Image" width={370} height={270} />
                                <div className="single-project-style1__img-category">
                                    <span>Agri-Tech</span>
                                </div>
                                <div className="single-project-style1__img-title">
                                    <h3><Link href="/project-details">Harvest AI</Link></h3>
                                </div>
                                <div className="single-project-style1__img-title-overlay">
                                    <h3><Link href="/project-details">Harvest AI</Link></h3>
                                    <p>Committed to Sustainable and Natural Farming for Future Generations.</p>
                                </div>
                                <div className="single-project-style1__img-icon">
                                    <div onClick={() => { setIndex(4); setOpen(true); }} className="lightbox-image">
                                        <i className="icon-arrow"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
                <div className="project-style1__btn text-center">
                    <Link href="/project-1">
                        <i className="icon-arrow"></i>
                        View More Projects
                    </Link>
                </div>
            </div>
            <Lightbox
                open={open}
                index={index}
                close={() => setOpen(false)}
                slides={slides}
            />
        </section>
    </>
  )
}