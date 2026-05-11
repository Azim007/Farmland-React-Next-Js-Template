
import Link from "next/link";


export default function Processing_Section() {
  return (
    <>
        <section className="processing-style1">
            <div className="container">
                <div className="processing-style1__inner">
                    <ul className="row">
                        
                        <li className="col-xl-3 col-lg-6 col-md-6">
                            <div className="single-processing-style1">
                                <div className="single-processing-style1__icon">
                                    <div className="single-processing-style1__icon-bg"
                                        style={{ backgroundImage: "url(/assets/images/backgrounds/processing-v1__icon-bg.png)" }}>
                                    </div>
                                    <i className="icon-harvest"></i>
                                </div>
                                <div className="single-processing-style1__content">
                                    <h3><Link href="/services">Harvesting</Link></h3>
                                    <p>Committed to eco-friendly <br />& chemicalfree farming <br />practices.</p>
                                </div>
                                <div className="single-processing-style1__btn">
                                    <Link href="/services" className="one">
                                        <i className="icon-arrow"></i>
                                        Read More
                                    </Link>
                                    <Link href="/services" className="two">
                                        Read More
                                        <i className="icon-arrow"></i>
                                    </Link>
                                </div>
                            </div>
                        </li>
                        
                        <li className="col-xl-3 col-lg-6 col-md-6">
                            <div className="single-processing-style1">
                                <div className="single-processing-style1__icon">
                                    <div className="single-processing-style1__icon-bg"
                                        style={{ backgroundImage: "url(/assets/images/backgrounds/processing-v1__icon-bg.png)" }}>
                                    </div>
                                    <i className="icon-tractor-1"></i>
                                </div>
                                <div className="single-processing-style1__content">
                                    <h3><Link href="/services">Cleaning & Sorting</Link></h3>
                                    <p>Committed to eco-friendly <br />& chemicalfree farming <br />practices.</p>
                                </div>
                                <div className="single-processing-style1__btn">
                                    <Link href="/services" className="one">
                                        <i className="icon-arrow"></i>
                                        Read More
                                    </Link>
                                    <Link href="/services" className="two">
                                        Read More
                                        <i className="icon-arrow"></i>
                                    </Link>
                                </div>
                            </div>
                        </li>
                        
                        <li className="col-xl-3 col-lg-6 col-md-6">
                            <div className="single-processing-style1">
                                <div className="single-processing-style1__icon">
                                    <div className="single-processing-style1__icon-bg"
                                        style={{ backgroundImage: "url(/assets/images/backgrounds/processing-v1__icon-bg.png)" }}>
                                    </div>
                                    <i className="icon-fruit-box"></i>
                                </div>
                                <div className="single-processing-style1__content">
                                    <h3><Link href="/services">Packaging</Link></h3>
                                    <p>Committed to eco-friendly <br />& chemicalfree farming <br />practices.</p>
                                </div>
                                <div className="single-processing-style1__btn">
                                    <Link href="/services" className="one">
                                        <i className="icon-arrow"></i>
                                        Read More
                                    </Link>
                                    <Link href="/services" className="two">
                                        Read More
                                        <i className="icon-arrow"></i>
                                    </Link>
                                </div>
                            </div>
                        </li>
                        
                        <li className="col-xl-3 col-lg-6 col-md-6">
                            <div className="single-processing-style1">
                                <div className="single-processing-style1__icon">
                                    <div className="single-processing-style1__icon-bg"
                                        style={{ backgroundImage: "url(/assets/images/backgrounds/processing-v1__icon-bg.png)" }}>
                                    </div>
                                    <i className="icon-pick-up-truck"></i>
                                </div>
                                <div className="single-processing-style1__content">
                                    <h3><Link href="/services">Distribution</Link></h3>
                                    <p>Committed to eco-friendly <br />& chemicalfree farming <br />practices.</p>
                                </div>
                                <div className="single-processing-style1__btn">
                                    <Link href="/services" className="one">
                                        <i className="icon-arrow"></i>
                                        Read More
                                    </Link>
                                    <Link href="/services" className="two">
                                        Read More
                                        <i className="icon-arrow"></i>
                                    </Link>
                                </div>
                            </div>
                        </li>

                    </ul>
                </div>
            </div>
        </section>
    </>
  )
}