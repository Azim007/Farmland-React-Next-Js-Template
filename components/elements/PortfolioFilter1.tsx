"use client";

import Link from "next/link";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Isotope from "isotope-layout";
import { useEffect, useRef, useState, useCallback } from "react";

interface PortfolioFilterProps {
  defaultFilter?: 1;
}

export default function PortfolioFilter1({}: PortfolioFilterProps) {
  const isotope = useRef<Isotope | null>(null);
  const [filterKey, setFilterKey] = useState("*");

  // Initialize Isotope
  useEffect(() => {
    const iso = new Isotope(".items-container", {
      itemSelector: ".masonry-item",
      percentPosition: true,
      masonry: { columnWidth: ".masonry-item" },
      transitionDuration: "0.75s",
    });
    isotope.current = iso;

    return () => iso.destroy();
  }, []);

  // Apply filter
  useEffect(() => {
    if (isotope.current) {
      filterKey === "*"
        ? isotope.current.arrange({ filter: "*" })
        : isotope.current.arrange({ filter: `.${filterKey}` });
    }
  }, [filterKey]);

  const handleFilterKeyChange = useCallback(
    (key: string) => () => setFilterKey(key),
    []
  );

  const activeBtn = (value: string) => (value === filterKey ? "filter active" : "filter");

    // lightbox statement
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);

    // Collect all lightbox images in one array
    const slides = [
        { src: "/assets/images/projects/project-page-v1-1.jpg" },
        { src: "/assets/images/projects/project-page-v1-2.jpg" },
        { src: "/assets/images/projects/project-page-v1-3.jpg" },
        { src: "/assets/images/projects/project-page-v1-4.jpg" },
        { src: "/assets/images/projects/project-page-v1-5.jpg" },
        { src: "/assets/images/projects/project-page-v1-6.jpg" },
    ];

  return (
        <section className="project-page-one">
            <div className="container">

                <div className="project-page-one__top">
                    <div className="sec-title sec-title-animation animation-style2 text-center">
                        <div className="sub-title">
                            <div className="icon">
                                <i className="icon-hat"></i>
                            </div>
                            <h4>Explore Projects</h4>
                        </div>
                        <h2 className="title-animation">Recently Completed Projects</h2>
                    </div>
                    <div className="project-menu-box">
                        <ul className="project-filter text-center clearfix post-filter has-dynamic-filters-counter">
                            <li className={activeBtn("*")} onClick={handleFilterKeyChange("*")}>
                                <span className="filter-text">All Projects</span>
                            </li>
                            <li className={activeBtn("cattle")} onClick={handleFilterKeyChange("cattle")}>
                                <span className="filter-text">Cattle</span>
                            </li>
                            <li className={activeBtn("farms")} onClick={handleFilterKeyChange("farms")}>
                                <span className="filter-text">Farms</span>
                            </li>
                            <li className={activeBtn("fruit")} onClick={handleFilterKeyChange("fruit")}>
                                <span className="filter-text">Fruit</span>
                            </li>
                            <li className={activeBtn("harvest")} onClick={handleFilterKeyChange("harvest")}>
                                <span className="filter-text">Harvest</span>
                            </li>
                            <li className={activeBtn("organic")} onClick={handleFilterKeyChange("organic")}>
                                <span className="filter-text">Organic</span>
                            </li>
                            <li className={activeBtn("vegetable")} onClick={handleFilterKeyChange("vegetable")}>
                                <span className="filter-text">Vegetable</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="row filter-layout masonary-layout items-container">
                    
                    <div className="col-xl-6 col-lg-6 masonry-item filter-item cattle farms organic">
                        <div className="single-project-page-one">
                            <div className="single-project-page-one__img">
                                <Image src="/assets/images/projects/project-page-v1-1.jpg" alt="Image" width={570} height={550} priority />
                                <div className="single-project-page-one__img-icon">
                                    <div onClick={() => { setIndex(0); setOpen(true); }} className="lightbox-image">
                                        <i className="icon-resize"></i>
                                    </div>
                                </div>
                                <div className="single-project-page-one__img-content">
                                    <h3><Link href="#">Aqua Culture</Link></h3>
                                    <p>
                                        Advanced and sustainable fish and seafood farming for a healthier planet and
                                        thriving ecosystems.
                                    </p>
                                </div>
                                <div className="single-project-page-one__img-btn">
                                    <Link href="#"><i className="icon-arrow"></i></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-xl-6 col-lg-6 masonry-item filter-item farms organic">
                        <div className="single-project-page-one">
                            <div className="single-project-page-one__img">
                                <Image src="/assets/images/projects/project-page-v1-2.jpg" alt="Image" width={570} height={550} priority />
                                <div className="single-project-page-one__img-icon">
                                    <div onClick={() => { setIndex(1); setOpen(true); }} className="lightbox-image">
                                        <i className="icon-resize"></i>
                                    </div>
                                </div>
                                <div className="single-project-page-one__img-content">
                                    <h3><Link href="#">Dairy & Beef</Link></h3>
                                    <p>Premium dairy and beef farming for nutritious milk and high-quality meat
                                        production sustainability.</p>
                                </div>
                                <div className="single-project-page-one__img-btn">
                                    <Link href="#"><i className="icon-arrow"></i></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-xl-6 col-lg-6 masonry-item filter-item fruit harvest organic">
                        <div className="single-project-page-one">
                            <div className="single-project-page-one__img">
                                <Image src="/assets/images/projects/project-page-v1-3.jpg" alt="Image" width={570} height={550} priority />
                                <div className="single-project-page-one__img-icon">
                                    <div onClick={() => { setIndex(2); setOpen(true); }} className="lightbox-image">
                                        <i className="icon-resize"></i>
                                    </div>
                                </div>
                                <div className="single-project-page-one__img-content">
                                    <h3><Link href="#">Organic Farming</Link></h3>
                                    <p>Eco-friendly organic farming practices for healthier crops and a sustainable
                                        agricultural environment.</p>
                                </div>
                                <div className="single-project-page-one__img-btn">
                                    <Link href="#"><i className="icon-arrow"></i></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-xl-6 col-lg-6 masonry-item filter-item organic vegetable">
                        <div className="single-project-page-one">
                            <div className="single-project-page-one__img">
                                <Image src="/assets/images/projects/project-page-v1-4.jpg" alt="Image" width={570} height={550} priority />
                                <div className="single-project-page-one__img-icon">
                                    <div onClick={() => { setIndex(3); setOpen(true); }} className="lightbox-image">
                                        <i className="icon-resize"></i>
                                    </div>
                                </div>
                                <div className="single-project-page-one__img-content">
                                    <h3><Link href="#">Fresh Harvest</Link></h3>
                                    <p>Nutritious, farm-fresh vegetables grown sustainably for a healthier and greener
                                        future.</p>
                                </div>
                                <div className="single-project-page-one__img-btn">
                                    <Link href="#"><i className="icon-arrow"></i></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-xl-6 col-lg-6 masonry-item filter-item harvest organic vegetable">
                        <div className="single-project-page-one">
                            <div className="single-project-page-one__img">
                                <Image src="/assets/images/projects/project-page-v1-5.jpg" alt="Image" width={570} height={550} priority />
                                <div className="single-project-page-one__img-icon">
                                    <div onClick={() => { setIndex(4); setOpen(true); }} className="lightbox-image">
                                        <i className="icon-resize"></i>
                                    </div>
                                </div>
                                <div className="single-project-page-one__img-content">
                                    <h3><Link href="#">Fruit Growers</Link></h3>
                                    <p>Expert fruit growers cultivating a variety of fresh, flavorful, and nutrient rich
                                        produce.</p>
                                </div>
                                <div className="single-project-page-one__img-btn">
                                    <Link href="#"><i className="icon-arrow"></i></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-xl-6 col-lg-6 masonry-item filter-item cattle farms harvest organic">
                        <div className="single-project-page-one">
                            <div className="single-project-page-one__img">
                                <Image src="/assets/images/projects/project-page-v1-6.jpg" alt="Image" width={570} height={550} priority />
                                <div className="single-project-page-one__img-icon">
                                    <div onClick={() => { setIndex(5); setOpen(true); }} className="lightbox-image">
                                        <i className="icon-resize"></i>
                                    </div>
                                </div>
                                <div className="single-project-page-one__img-content">
                                    <h3><Link href="#">Garden Flowers</Link></h3>
                                    <p>Beautiful garden flowers cultivated with care for vibrant colors, scents, and a
                                        flourishing landscape.</p>
                                </div>
                                <div className="single-project-page-one__img-btn">
                                    <Link href="#"><i className="icon-arrow"></i></Link>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
                <div className="project-page-one__btn">
                    <Link className="btn-one" href="#">
                        <i className="icon-arrow"></i>
                        <span className="txt">Load More Project</span>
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
  );
}
