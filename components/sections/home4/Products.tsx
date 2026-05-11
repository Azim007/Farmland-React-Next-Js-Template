import Image from "next/image";
import Link from "next/link";


export default function Products_Section() {
  return (
    <>
        <section className="products-style1 products-style1--style2">
            <div className="products-style1--style2__bg">
                <div className="section-top-shape"
                    style={{ backgroundImage: "url(/assets/images/shapes/section-top-shape.png)" }}></div>
            </div>
            <div className="container">
                <div className="sec-title withtext text-center sec-title-animation animation-style2">
                    <div className="sub-title">
                        <div className="icon">
                            <i className="icon-hat"></i>
                        </div>
                        <h4>Products</h4>
                    </div>
                    <h2 className="title-animation">Eco-Friendly Farming Practices</h2>
                    <div className="text">
                        <p>Delivering sustainable, high-quality farming solutions with <br />innovation and care.</p>
                    </div>
                </div>
                <div className="row">
                    
                    <div className="col-xl-4 col-lg-4">
                        <div className="single-products-style1">
                            <div className="single-products-style1__img">
                                <div className="single-products-style1__img-inner">
                                    <Image src="/assets/images/products/product-v1-1.jpg" alt="Image" width={370} height={270} priority />
                                </div>
                                <div className="single-products-style1__img-overlay">
                                    <div className="single-products-style1__img-overlay-icon">
                                        <i className="icon-kale"></i>
                                    </div>
                                    <div className="single-products-style1__img-overlay-title">
                                        <h3><Link href="/service-single-1-fresh-produce">Fresh Produce</Link></h3>
                                    </div>
                                    <div className="single-products-style1__img-overlay-count">
                                        <h2>01</h2>
                                    </div>
                                </div>
                            </div>
                            <div className="single-products-style1__content">
                                <div className="single-products-style1__content-text">
                                    <p>Fresh, locally grown fruits & vegetables, harvested at peak ripeness.</p>
                                </div>
                                <div className="single-products-style1__content-btn">
                                    <Link href="/service-single-1-fresh-produce">
                                        <i className="one icon-arrow"></i>
                                        Read More
                                        <i className="two icon-arrow"></i>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-xl-4 col-lg-4">
                        <div className="single-products-style1">
                            <div className="single-products-style1__img">
                                <div className="single-products-style1__img-inner">
                                    <Image src="/assets/images/products/product-v1-2.jpg" alt="Image" width={370} height={270} priority />
                                </div>
                                <div className="single-products-style1__img-overlay">
                                    <div className="single-products-style1__img-overlay-icon">
                                        <i className="icon-cheese"></i>
                                    </div>
                                    <div className="single-products-style1__img-overlay-title">
                                        <h3><Link href="/service-single-2-dairy-products">Dairy Products</Link></h3>
                                    </div>
                                    <div className="single-products-style1__img-overlay-count">
                                        <h2>02</h2>
                                    </div>
                                </div>
                            </div>
                            <div className="single-products-style1__content">
                                <div className="single-products-style1__content-text">
                                    <p>Pure, farm-fresh dairy products made with care and quality.</p>
                                </div>
                                <div className="single-products-style1__content-btn">
                                    <Link href="/service-single-2-dairy-products">
                                        <i className="one icon-arrow"></i>
                                        Read More
                                        <i className="two icon-arrow"></i>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-xl-4 col-lg-4">
                        <div className="single-products-style1">
                            <div className="single-products-style1__img">
                                <div className="single-products-style1__img-inner">
                                    <Image src="/assets/images/products/product-v1-3.jpg" alt="Image" width={370} height={270} priority />
                                </div>
                                <div className="single-products-style1__img-overlay">
                                    <div className="single-products-style1__img-overlay-icon">
                                        <i className="icon-hen"></i>
                                    </div>
                                    <div className="single-products-style1__img-overlay-title">
                                        <h3><Link href="/service-single-3-livestock">Livestock Products</Link></h3>
                                    </div>
                                    <div className="single-products-style1__img-overlay-count">
                                        <h2>03</h2>
                                    </div>
                                </div>
                            </div>
                            <div className="single-products-style1__content">
                                <div className="single-products-style1__content-text">
                                    <p>High-quality, naturally raised livestock products with care.</p>
                                </div>
                                <div className="single-products-style1__content-btn">
                                    <Link href="/service-single-3-livestock">
                                        <i className="one icon-arrow"></i>
                                        Read More
                                        <i className="two icon-arrow"></i>
                                    </Link>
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