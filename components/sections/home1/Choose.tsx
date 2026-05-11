
import Image from "next/image";
import Link from "next/link";


export default function Choose_Section() {
  return (
    <>
        <section className="why-choose-style1">
            <div className="container">

                <div className="sec-title withtext text-center sec-title-animation animation-style2">
                    <div className="sub-title">
                        <div className="icon">
                            <i className="icon-hat"></i>
                        </div>
                        <h4>Why Choose US</h4>
                    </div>
                    <h2 className="title-animation">Eco-Friendly Farming Practices</h2>
                    <div className="text">
                        <p>
                            Delivering sustainable, high-quality farming solutions with <br />
                            innovation and care.
                        </p>
                    </div>
                </div>

                <div className="row">
                    
                    <div className="col-xl-4 col-lg-4 col-md-6">
                        <div className="why-choose-style1__single-wrap">
                            <div className="why-choose-style1__single text-center">
                                <div className="why-choose-style1__single-shape1">
                                    <Image src="/assets/images/shapes/why-choose-v1-shape1.png" alt="Image" width={100} height={54} priority />
                                </div>
                                <div className="why-choose-style1__single-content">
                                    <h2>01</h2>
                                    <h3><Link href="/about">Quality Products</Link></h3>
                                    <p>Committed to eco-friendly & chemical <br />free farming practices.</p>
                                </div>

                                <div className="why-choose-style1__single-icon">
                                    <span className="icon-organic"><span className="path1"></span><span
                                            className="path2"></span><span className="path3"></span></span>
                                </div>
                            </div>
                            <div className="why-choose-style1__single text-center">
                                <div className="why-choose-style1__single-shape2">
                                    <Image src="/assets/images/shapes/why-choose-v1-shape2.png" alt="Image" width={100} height={54} priority />
                                </div>
                                <div className="why-choose-style1__single-content">
                                    <h2>03</h2>
                                    <h3><Link href="/about">Locally Grown</Link></h3>
                                    <p>As a local farm, Proud to support our <br />community with fresh products.</p>
                                </div>

                                <div className="why-choose-style1__single-icon">
                                    <span className="icon-barn"><span className="path1"></span><span
                                            className="path2"></span></span>
                                </div>
                            </div>
                        </div>
                    </div>
                    

                    <div className="col-xl-4 col-lg-4 col-md-6 why-choose-style1__col-none">
                        <div className="why-choose-style1__img">
                            <div className="why-choose-style1__img-round"></div>
                            <div className="why-choose-style1__img-inner">
                                <Image src="/assets/images/resources/why-choose-v1-1.png" alt="Image" width={370} height={498} priority />
                            </div>
                        </div>

                    </div>
                    

                    <div className="col-xl-4 col-lg-4 col-md-6">
                        <div className="why-choose-style1__single-wrap">
                            <div className="why-choose-style1__single text-center">
                                <div className="why-choose-style1__single-shape3">
                                    <Image src="/assets/images/shapes/why-choose-v1-shape3.png" alt="Image" width={100} height={54} priority />
                                </div>
                                <div className="why-choose-style1__single-content">
                                    <h2>02</h2>
                                    <h3><Link href="/about">Chemical-Free</Link></h3>
                                    <p>Our products are certified organic, free <br />from harmful chemicals.</p>
                                </div>

                                <div className="why-choose-style1__single-icon">
                                    <span className="icon-pesticide"><span className="path1"></span><span
                                            className="path2"></span><span className="path3"></span></span>
                                </div>
                            </div>

                            <div className="why-choose-style1__single text-center">
                                <div className="why-choose-style1__single-shape4">
                                    <Image src="/assets/images/shapes/why-choose-v1-shape4.png" alt="Image" width={100} height={54} priority />
                                </div>
                                <div className="why-choose-style1__single-content">
                                    <h2>04</h2>
                                    <h3><Link href="/about">Ethically Sourced</Link></h3>
                                    <p>We offer high-quality farm products at <br />affordable prices.</p>
                                </div>

                                <div className="why-choose-style1__single-icon">
                                    <span className="icon-scarecrow"><span className="path1"></span><span
                                            className="path2"></span></span>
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