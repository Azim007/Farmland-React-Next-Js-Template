
import Image from "next/image";
import Link from "next/link";


export default function Farmed_Section() {
  return (
    <>
        <section className="farmed-style1">
            <div className="container">
                <div className="row">
                    <div className="col-xl-6 col-lg-6">
                        <div className="farmed-style1__left">
                            <div className="sec-title withtext text-left sec-title-animation animation-style2">
                                <div className="sub-title">
                                    <div className="icon">
                                        <i className="icon-hat"></i>
                                    </div>
                                    <h4>Farmed for You</h4>
                                </div>
                                <h2 className="title-animation">Freshly Farmed for You</h2>
                                <div className="text">
                                    <p>We take pride in growing and raising high-quality, natural products
                                        withcare. From nutrient-rich crops to ethically raised livestock,every
                                        product is cultivated with freshness in mind.</p>
                                </div>
                            </div>
                            <div className="farmed-style1__img">
                                <Image src="/assets/images/resources/farmed-style1-img-1.jpg" alt="Image" width={550} height={257} priority />
                            </div>
                            <div className="farmed-style1__points-box">
                                <ul className="farmed-style1__points">
                                    <li>
                                        <div className="icon">
                                            <span className="icon-cross"><span className="path1"></span><span
                                                    className="path2"></span><span className="path3"></span><span
                                                    className="path4"></span><span className="path5"></span><span
                                                    className="path6"></span><span className="path7"></span><span
                                                    className="path8"></span></span>
                                        </div>
                                        <div className="text">
                                            <h4>No Harmful <br />  Chemicals</h4>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="icon">
                                            <span className="icon-cross"><span className="path1"></span><span
                                                    className="path2"></span><span className="path3"></span><span
                                                    className="path4"></span><span className="path5"></span><span
                                                    className="path6"></span><span className="path7"></span><span
                                                    className="path8"></span></span>
                                        </div>
                                        <div className="text">
                                            <h4>No <br />  Overgrazing</h4>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="icon">
                                            <span className="icon-cross"><span className="path1"></span><span
                                                    className="path2"></span><span className="path3"></span><span
                                                    className="path4"></span><span className="path5"></span><span
                                                    className="path6"></span><span className="path7"></span><span
                                                    className="path8"></span></span>
                                        </div>
                                        <div className="text">
                                            <h4>Avoid Soil <br />  Erosion</h4>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-6 col-lg-6">
                        <div className="farmed-style1__right">
                            <div className="row">
                                
                                <div className="col-xl-6 col-lg-6 col-md-6">
                                    <div className="farmed-style1__single">
                                        <div className="farmed-style1__icon">
                                            <Image src="/assets/images/icon/icon-carrot.png" alt="Image" width={70} height={70} priority />
                                        </div>
                                        <h3 className="farmed-style1__title"><Link href="#">Carrot</Link></h3>
                                        <p className="farmed-style1__text">Crisp, organic and naturally
                                            grown farm carrots.</p>
                                        <div className="farmed-style1__arrow">
                                            <Link href="/services"><span className="icon-arrow"></span></Link>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="col-xl-6 col-lg-6 col-md-6">
                                    <div className="farmed-style1__single">
                                        <div className="farmed-style1__icon">
                                            <Image src="/assets/images/icon/icon-corn.png" alt="Icon" width={70} height={70} priority />
                                        </div>
                                        <h3 className="farmed-style1__title"><Link href="#">Corn</Link></h3>
                                        <p className="farmed-style1__text">Delicious, farm-grown and
                                            sweet golden corn.</p>
                                        <div className="farmed-style1__arrow">
                                            <Link href="/services"><span className="icon-arrow"></span></Link>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="col-xl-6 col-lg-6 col-md-6">
                                    <div className="farmed-style1__single">
                                        <div className="farmed-style1__icon">
                                            <Image src="/assets/images/icon/icon-beetroot.png" alt="Icon" width={70} height={70} priority />
                                        </div>
                                        <h3 className="farmed-style1__title"><Link href="#">Beetroot</Link></h3>
                                        <p className="farmed-style1__text">Rich, organic, and naturally
                                            grown farm beetroots.</p>
                                        <div className="farmed-style1__arrow">
                                            <Link href="/services"><span className="icon-arrow"></span></Link>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="col-xl-6 col-lg-6 col-md-6">
                                    <div className="farmed-style1__single">
                                        <div className="farmed-style1__icon">
                                            <Image src="/assets/images/icon/icon-lemon.png" alt="Icon" width={70} height={70} priority />
                                        </div>
                                        <h3 className="farmed-style1__title"><Link href="#">Lemon</Link></h3>
                                        <p className="farmed-style1__text">Zesty, organic, and naturally
                                            grown farm lemons.</p>
                                        <div className="farmed-style1__arrow">
                                            <Link href="/services"><span className="icon-arrow"></span></Link>
                                        </div>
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