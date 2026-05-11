
import Link from "next/link";


export default function Feature_Section() {
  return (
    <>
        <section className="do-dont-style1">
            <div className="do-dont-style1__bg"
                style={{ backgroundImage: "url(/assets/images/backgrounds/do-dont-v1__bg.jpg)" }}>
            </div>
            <div className="container">
                <div className="row">
                    <div className="col-xl-4">
                        <div className="do-dont-style1__content">
                            <div className="sec-title white withtext sec-title-animation animation-style2">
                                <div className="sub-title">
                                    <div className="icon">
                                        <i className="icon-hat"></i>
                                    </div>
                                    <h4>Do&apos;s & Don&apos;ts</h4>
                                </div>
                                <h2 className="title-animation">Healthy Farming, Better Future</h2>
                                <div className="text">
                                    <p>Committed to eco-friendly & chemical <br />free farming practices.</p>
                                </div>
                            </div>
                            <div className="do-dont-style1__content-btn">
                                <Link className="btn-one" href="#">
                                    <i className="icon-arrow"></i>
                                    <span className="txt">Grow with Us!</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-8">
                        <div className="do-dont-style1__right">
                            <div className="do-dont-style1__right-bg"
                                style={{ backgroundImage: "url(/assets/images/backgrounds/do-dont-v1__bg2.png)" }}>
                            </div>
                            <div className="do-dont-style1__right-text">
                                <span>Do&apos;s & Don&apos;ts</span>
                            </div>
                            <div className="row">
                                <div className="col-xl-6 col-lg-6 col-md-6">
                                    <div className="do-dont-style1__right-inner">
                                        <ul className="row">
                                            <li className="col-xl-6 col-lg-6 col-md-6">
                                                <div className="do-dont-style1__right-single">
                                                    <div className="do-dont-style1__right-single-icon">
                                                        <span className="icon-check-mark"><span className="path1"></span><span
                                                                className="path2"></span><span className="path3"></span><span
                                                                className="path4"></span><span className="path5"></span><span
                                                                className="path6"></span><span className="path7"></span></span>
                                                    </div>
                                                    <div className="do-dont-style1__right-single-title">
                                                        <h4><Link href="#">Promote<br /> Soil Health</Link></h4>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="col-xl-6 col-lg-6 col-md-6">
                                                <div className="do-dont-style1__right-single">
                                                    <div className="do-dont-style1__right-single-icon">
                                                        <span className="icon-check-mark"><span className="path1"></span><span
                                                                className="path2"></span><span className="path3"></span><span
                                                                className="path4"></span><span className="path5"></span><span
                                                                className="path6"></span><span className="path7"></span></span>
                                                    </div>
                                                    <div className="do-dont-style1__right-single-title">
                                                        <h4><Link href="#">Water <br />Conservation</Link></h4>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="col-xl-6 col-lg-6 col-md-6 two">
                                                <div className="do-dont-style1__right-single">
                                                    <div className="do-dont-style1__right-single-icon">
                                                        <span className="icon-check-mark"><span className="path1"></span><span
                                                                className="path2"></span><span className="path3"></span><span
                                                                className="path4"></span><span className="path5"></span><span
                                                                className="path6"></span><span className="path7"></span></span>
                                                    </div>
                                                    <div className="do-dont-style1__right-single-title">
                                                        <h4><Link href="#">Ensure Food <br />Safety</Link></h4>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="col-xl-6 col-lg-6 col-md-6 two">
                                                <div className="do-dont-style1__right-single">
                                                    <div className="do-dont-style1__right-single-icon">
                                                        <span className="icon-check-mark"><span className="path1"></span><span
                                                                className="path2"></span><span className="path3"></span><span
                                                                className="path4"></span><span className="path5"></span><span
                                                                className="path6"></span><span className="path7"></span></span>
                                                    </div>
                                                    <div className="do-dont-style1__right-single-title">
                                                        <h4><Link href="#">Water <br />Conservation</Link></h4>
                                                    </div>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="col-xl-6 col-lg-6 col-md-6">
                                    <div className="do-dont-style1__right-inner">
                                        <ul className="row">
                                            <li className="col-xl-6 col-lg-6 col-md-6">
                                                <div className="do-dont-style1__right-single">
                                                    <div className="do-dont-style1__right-single-icon">
                                                        <span className="icon-cross"><span className="path1"></span><span
                                                                className="path2"></span><span className="path3"></span><span
                                                                className="path4"></span><span className="path5"></span><span
                                                                className="path6"></span><span className="path7"></span><span
                                                                className="path8"></span></span>
                                                    </div>
                                                    <div className="do-dont-style1__right-single-title">
                                                        <h4><Link href="#">No Harmful <br />Chemicals</Link></h4>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="col-xl-6 col-lg-6 col-md-6">
                                                <div className="do-dont-style1__right-single">
                                                    <div className="do-dont-style1__right-single-icon">
                                                        <span className="icon-cross"><span className="path1"></span><span
                                                                className="path2"></span><span className="path3"></span><span
                                                                className="path4"></span><span className="path5"></span><span
                                                                className="path6"></span><span className="path7"></span><span
                                                                className="path8"></span></span>
                                                    </div>
                                                    <div className="do-dont-style1__right-single-title">
                                                        <h4><Link href="#">No Water <br />Wastage</Link></h4>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="col-xl-6 col-lg-6 col-md-6 two">
                                                <div className="do-dont-style1__right-single">
                                                    <div className="do-dont-style1__right-single-icon">
                                                        <span className="icon-cross"><span className="path1"></span><span
                                                                className="path2"></span><span className="path3"></span><span
                                                                className="path4"></span><span className="path5"></span><span
                                                                className="path6"></span><span className="path7"></span><span
                                                                className="path8"></span></span>
                                                    </div>
                                                    <div className="do-dont-style1__right-single-title">
                                                        <h4><Link href="#">No <br />Overgrazing</Link></h4>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="col-xl-6 col-lg-6 col-md-6 two">
                                                <div className="do-dont-style1__right-single">
                                                    <div className="do-dont-style1__right-single-icon">
                                                        <span className="icon-cross"><span className="path1"></span><span
                                                                className="path2"></span><span className="path3"></span><span
                                                                className="path4"></span><span className="path5"></span><span
                                                                className="path6"></span><span className="path7"></span><span
                                                                className="path8"></span></span>
                                                    </div>
                                                    <div className="do-dont-style1__right-single-title">
                                                        <h4><Link href="#">Avoid Soil <br />Erosion</Link></h4>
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
            </div>
        </section>
    </>
  )
}