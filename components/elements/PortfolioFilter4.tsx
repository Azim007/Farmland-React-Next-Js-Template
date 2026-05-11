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

export default function PortfolioFilter4({}: PortfolioFilterProps) {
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
        { src: "/assets/images/projects/project-page-v4-1.jpg" },
        { src: "/assets/images/projects/project-page-v4-2.jpg" },
        { src: "/assets/images/projects/project-page-v4-3.jpg" },
        { src: "/assets/images/projects/project-page-v4-4.jpg" },
        { src: "/assets/images/projects/project-page-v4-5.jpg" },
        { src: "/assets/images/projects/project-page-v4-6.jpg" },
        { src: "/assets/images/projects/project-page-v4-8.jpg" },
        { src: "/assets/images/projects/project-page-v4-9.jpg" },
        { src: "/assets/images/projects/project-page-v4-10.jpg" },
    ];

  return (
        <section className="project-page-four">
            <div className="container">

                <div className="project-page-four__top">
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
                    
                    <div className="col-xl-3 col-lg-6 col-md-6 masonry-item filter-item fruit harvest organic">
                        <div className="single-project-page-four">
                            <div className="single-project-page-four__img">
                                <Image src="/assets/images/projects/project-page-v4-1.jpg" alt="Image" width={440} height={620} priority />
                                <div className="single-project-page-four__img-icon">
                                    <div onClick={() => { setIndex(0); setOpen(true); }} className="lightbox-image">
                                        <i className="icon-arrow"></i>
                                    </div>
                                </div>
                                <div className="single-project-page-four__img-title">
                                    <h3><Link href="#">Organic Farming</Link></h3>
                                </div>
                                <div className="single-project-page-four__img-title-overlay">
                                    <h3><Link href="#">Organic Farming</Link></h3>
                                    <p>Eco-friendly Organic Farming practices for healthier crops and a sustainable
                                        agricultural environment.</p>
                                </div>
                                <div className="single-project-page-two__img-shape1">
                                    <Image src="/assets/images/shapes/single-project-page-one__shape1.png" alt="Shape" width={36} height={83} priority />
                                </div>
                                <div className="single-project-page-two__img-shape2">
                                    <Image src="/assets/images/shapes/single-project-page-one__shape2.png" alt="Shape" width={81} height={36} priority />
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-xl-3 col-lg-6 col-md-6 masonry-item filter-item farms organic">
                        <div className="single-project-page-four">
                            <div className="single-project-page-four__img">
                                <Image src="/assets/images/projects/project-page-v4-2.jpg" alt="Image" width={440} height={280} priority />
                                <div className="single-project-page-four__img-icon">
                                    <div onClick={() => { setIndex(1); setOpen(true); }} className="lightbox-image">
                                        <i className="icon-arrow"></i>
                                    </div>
                                </div>
                                <div className="single-project-page-four__img-title">
                                    <h3><Link href="#">Egg Production</Link></h3>
                                </div>
                                <div className="single-project-page-four__img-title-overlay">
                                    <h3><Link href="#">Egg Production</Link></h3>
                                    <p>Eco-friendly Egg Production practices for healthier crops and a sustainable
                                        agricultural environment.</p>
                                </div>
                                <div className="single-project-page-two__img-shape1">
                                    <Image src="/assets/images/shapes/single-project-page-one__shape1.png" alt="Shape" width={36} height={83} priority />
                                </div>
                                <div className="single-project-page-two__img-shape2">
                                    <Image src="/assets/images/shapes/single-project-page-one__shape2.png" alt="Shape" width={81} height={36} priority />
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-xl-3 col-lg-6 col-md-6 masonry-item filter-item harvest organic vegetable">
                        <div className="single-project-page-four">
                            <div className="single-project-page-four__img">
                                <Image src="/assets/images/projects/project-page-v4-4.jpg" alt="Image" width={440} height={360} priority />
                                <div className="single-project-page-four__img-icon">
                                    <div onClick={() => { setIndex(2); setOpen(true); }} className="lightbox-image">
                                        <i className="icon-arrow"></i>
                                    </div>
                                </div>
                                <div className="single-project-page-four__img-title">
                                    <h3><Link href="#">Fresh Harvest</Link></h3>
                                </div>
                                <div className="single-project-page-four__img-title-overlay">
                                    <h3><Link href="#">Fresh Harvest</Link></h3>
                                    <p>Eco-friendly Fresh Harvest practices for healthier crops and a sustainable
                                        agricultural environment.</p>
                                </div>
                                <div className="single-project-page-two__img-shape1">
                                    <Image src="/assets/images/shapes/single-project-page-one__shape1.png" alt="Shape" width={36} height={83} priority />
                                </div>
                                <div className="single-project-page-two__img-shape2">
                                    <Image src="/assets/images/shapes/single-project-page-one__shape2.png" alt="Shape" width={81} height={36} priority />
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-xl-3 col-lg-6 col-md-6 masonry-item filter-item cattle farms organic">
                        <div className="single-project-page-four">
                            <div className="single-project-page-four__img">
                                <Image src="/assets/images/projects/project-page-v4-6.jpg" alt="Image" width={440} height={620} priority />
                                <div className="single-project-page-four__img-icon">
                                    <div onClick={() => { setIndex(3); setOpen(true); }} className="lightbox-image">
                                        <i className="icon-arrow"></i>
                                    </div>
                                </div>
                                <div className="single-project-page-four__img-title">
                                    <h3><Link href="#">Dairy & Beef</Link></h3>
                                </div>
                                <div className="single-project-page-four__img-title-overlay">
                                    <h3><Link href="#">Dairy & Beef</Link></h3>
                                    <p>Eco-friendly Dairy & Beef practices for healthier crops and a sustainable
                                        agricultural environment.</p>
                                </div>
                                <div className="single-project-page-two__img-shape1">
                                    <Image src="/assets/images/shapes/single-project-page-one__shape1.png" alt="Shape" width={36} height={83} priority />
                                </div>
                                <div className="single-project-page-two__img-shape2">
                                    <Image src="/assets/images/shapes/single-project-page-one__shape2.png" alt="Shape" width={81} height={36} priority />
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-xl-3 col-lg-6 col-md-6 masonry-item filter-item fruit harvest organic">
                        <div className="single-project-page-four">
                            <div className="single-project-page-four__img">
                                <Image src="/assets/images/projects/project-page-v4-3.jpg" alt="Image" width={440} height={310} priority />
                                <div className="single-project-page-four__img-icon">
                                    <div onClick={() => { setIndex(4); setOpen(true); }} className="lightbox-image">
                                        <i className="icon-arrow"></i>
                                    </div>
                                </div>
                                <div className="single-project-page-four__img-title">
                                    <h3><Link href="#">Fruit Growers</Link></h3>
                                </div>
                                <div className="single-project-page-four__img-title-overlay">
                                    <h3><Link href="#">Fruit Growers</Link></h3>
                                    <p>Eco-friendly Fruit Growers practices for healthier crops and a sustainable
                                        agricultural environment.</p>
                                </div>
                                <div className="single-project-page-two__img-shape1">
                                    <Image src="/assets/images/shapes/single-project-page-one__shape1.png" alt="Shape" width={36} height={83} priority />
                                </div>
                                <div className="single-project-page-two__img-shape2">
                                    <Image src="/assets/images/shapes/single-project-page-one__shape2.png" alt="Shape" width={81} height={36} priority />
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-xl-3 col-lg-6 col-md-6 masonry-item filter-item farms organic">
                        <div className="single-project-page-four">
                            <div className="single-project-page-four__img">
                                <Image src="/assets/images/projects/project-page-v4-5.jpg" alt="Image" width={440} height={230} priority />
                                <div className="single-project-page-four__img-icon">
                                    <div onClick={() => { setIndex(5); setOpen(true); }} className="lightbox-image">
                                        <i className="icon-arrow"></i>
                                    </div>
                                </div>
                                <div className="single-project-page-four__img-title">
                                    <h3><Link href="#">Aqua Culture</Link></h3>
                                </div>
                                <div className="single-project-page-four__img-title-overlay">
                                    <h3><Link href="#">Aqua Culture</Link></h3>
                                    <p>Eco-friendly Aqua Culture practices for healthier crops and a sustainable
                                        agricultural environment.</p>
                                </div>
                                <div className="single-project-page-two__img-shape1">
                                    <Image src="/assets/images/shapes/single-project-page-one__shape1.png" alt="Shape" width={36} height={83} priority />
                                </div>
                                <div className="single-project-page-two__img-shape2">
                                    <Image src="/assets/images/shapes/single-project-page-one__shape2.png" alt="Shape" width={81} height={36} priority />
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-xl-3 col-lg-6 col-md-6 masonry-item filter-item cattle farms organic">
                        <div className="single-project-page-four">
                            <div className="single-project-page-four__img">
                                <Image src="/assets/images/projects/project-page-v4-6.jpg" alt="Image" width={440} height={620} priority />
                                <div className="single-project-page-four__img-icon">
                                    <div onClick={() => { setIndex(6); setOpen(true); }} className="lightbox-image">
                                        <i className="icon-arrow"></i>
                                    </div>
                                </div>
                                <div className="single-project-page-four__img-title">
                                    <h3><Link href="#">Dairy & Beef</Link></h3>
                                </div>
                                <div className="single-project-page-four__img-title-overlay">
                                    <h3><Link href="#">Dairy & Beef</Link></h3>
                                    <p>Eco-friendly Dairy & Beef practices for healthier crops and a sustainable
                                        agricultural environment.</p>
                                </div>
                                <div className="single-project-page-two__img-shape1">
                                    <Image src="/assets/images/shapes/single-project-page-one__shape1.png" alt="Shape" width={36} height={83} priority />
                                </div>
                                <div className="single-project-page-two__img-shape2">
                                    <Image src="/assets/images/shapes/single-project-page-one__shape2.png" alt="Shape" width={81} height={36} priority />
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-xl-3 col-lg-6 col-md-6 masonry-item filter-item harvest organic vegetable">
                        <div className="single-project-page-four">
                            <div className="single-project-page-four__img">
                                <Image src="/assets/images/projects/project-page-v4-4.jpg" alt="Image" width={440} height={360} priority />
                                <div className="single-project-page-four__img-icon">
                                    <div onClick={() => { setIndex(7); setOpen(true); }} className="lightbox-image">
                                        <i className="icon-arrow"></i>
                                    </div>
                                </div>
                                <div className="single-project-page-four__img-title">
                                    <h3><Link href="#">Fresh Harvest</Link></h3>
                                </div>
                                <div className="single-project-page-four__img-title-overlay">
                                    <h3><Link href="#">Fresh Harvest</Link></h3>
                                    <p>Eco-friendly Fresh Harvest practices for healthier crops and a sustainable
                                        agricultural environment.</p>
                                </div>
                                <div className="single-project-page-two__img-shape1">
                                    <Image src="/assets/images/shapes/single-project-page-one__shape1.png" alt="Shape" width={36} height={83} priority />
                                </div>
                                <div className="single-project-page-two__img-shape2">
                                    <Image src="/assets/images/shapes/single-project-page-one__shape2.png" alt="Shape" width={81} height={36} priority />
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-xl-3 col-lg-6 col-md-6 masonry-item filter-item farms organic">
                        <div className="single-project-page-four">
                            <div className="single-project-page-four__img">
                                <Image src="/assets/images/projects/project-page-v4-2.jpg" alt="Image" width={440} height={280} priority />
                                <div className="single-project-page-four__img-icon">
                                    <div onClick={() => { setIndex(8); setOpen(true); }} className="lightbox-image">
                                        <i className="icon-arrow"></i>
                                    </div>
                                </div>
                                <div className="single-project-page-four__img-title">
                                    <h3><Link href="#">Egg Production</Link></h3>
                                </div>
                                <div className="single-project-page-four__img-title-overlay">
                                    <h3><Link href="#">Egg Production</Link></h3>
                                    <p>Eco-friendly Egg Production practices for healthier crops and a sustainable
                                        agricultural environment.</p>
                                </div>
                                <div className="single-project-page-two__img-shape1">
                                    <Image src="/assets/images/shapes/single-project-page-one__shape1.png" alt="Shape" width={36} height={83} priority />
                                </div>
                                <div className="single-project-page-two__img-shape2">
                                    <Image src="/assets/images/shapes/single-project-page-one__shape2.png" alt="Shape" width={81} height={36} priority />
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-xl-3 col-lg-6 col-md-6 masonry-item filter-item fruit harvest organic">
                        <div className="single-project-page-four">
                            <div className="single-project-page-four__img">
                                <Image src="/assets/images/projects/project-page-v4-1.jpg" alt="Image" width={440} height={620} priority />
                                <div className="single-project-page-four__img-icon">
                                    <div onClick={() => { setIndex(9); setOpen(true); }} className="lightbox-image">
                                        <i className="icon-arrow"></i>
                                    </div>
                                </div>
                                <div className="single-project-page-four__img-title">
                                    <h3><Link href="#">Organic Farming</Link></h3>
                                </div>
                                <div className="single-project-page-four__img-title-overlay">
                                    <h3><Link href="#">Organic Farming</Link></h3>
                                    <p>Eco-friendly Organic Farming practices for healthier crops and a sustainable
                                        agricultural environment.</p>
                                </div>
                                <div className="single-project-page-two__img-shape1">
                                    <Image src="/assets/images/shapes/single-project-page-one__shape1.png" alt="Shape" width={36} height={83} priority />
                                </div>
                                <div className="single-project-page-two__img-shape2">
                                    <Image src="/assets/images/shapes/single-project-page-one__shape2.png" alt="Shape" width={81} height={36} priority />
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-xl-3 col-lg-6 col-md-6 masonry-item filter-item fruit harvest organic">
                        <div className="single-project-page-four">
                            <div className="single-project-page-four__img">
                                <Image src="/assets/images/projects/project-page-v4-3.jpg" alt="Image" width={440} height={310} priority />
                                <div className="single-project-page-four__img-icon">
                                    <div onClick={() => { setIndex(10); setOpen(true); }} className="lightbox-image">
                                        <i className="icon-arrow"></i>
                                    </div>
                                </div>
                                <div className="single-project-page-four__img-title">
                                    <h3><Link href="#">Fruit Growers</Link></h3>
                                </div>
                                <div className="single-project-page-four__img-title-overlay">
                                    <h3><Link href="#">Fruit Growers</Link></h3>
                                    <p>Eco-friendly Fruit Growers practices for healthier crops and a sustainable
                                        agricultural environment.</p>
                                </div>
                                <div className="single-project-page-two__img-shape1">
                                    <Image src="/assets/images/shapes/single-project-page-one__shape1.png" alt="Shape" width={36} height={83} priority />
                                </div>
                                <div className="single-project-page-two__img-shape2">
                                    <Image src="/assets/images/shapes/single-project-page-one__shape2.png" alt="Shape" width={81} height={36} priority />
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-xl-3 col-lg-6 col-md-6 masonry-item filter-item farms organic">
                        <div className="single-project-page-four">
                            <div className="single-project-page-four__img">
                                <Image src="/assets/images/projects/project-page-v4-5.jpg" alt="Image" width={440} height={230} priority />
                                <div className="single-project-page-four__img-icon">
                                    <div onClick={() => { setIndex(11); setOpen(true); }} className="lightbox-image">
                                        <i className="icon-arrow"></i>
                                    </div>
                                </div>
                                <div className="single-project-page-four__img-title">
                                    <h3><Link href="#">Aqua Culture</Link></h3>
                                </div>
                                <div className="single-project-page-four__img-title-overlay">
                                    <h3><Link href="#">Aqua Culture</Link></h3>
                                    <p>Eco-friendly Aqua Culture practices for healthier crops and a sustainable
                                        agricultural environment.</p>
                                </div>
                                <div className="single-project-page-two__img-shape1">
                                    <Image src="/assets/images/shapes/single-project-page-one__shape1.png" alt="Shape" width={36} height={83} priority />
                                </div>
                                <div className="single-project-page-two__img-shape2">
                                    <Image src="/assets/images/shapes/single-project-page-one__shape2.png" alt="Shape" width={81} height={36} priority />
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
