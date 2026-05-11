"use client";
import Image from "next/image";
import Link from "next/link";
import CustomSelect from "@/components/elements/CustomSelect";


export default function Products_Section() {

    const options = [
        { value: "0", label: "Dairy Products" },
        { value: "1", label: "Cow Milk" },
        { value: "2", label: "Beef" },
        { value: "3", label: "Goat Meat" },
        { value: "4", label: "Chicken" },
    ];

    const handleSelectChange = (value: string) => {
        console.log("Selected value:", value);
    };

  return (
    <>
        <section className="products-style2">
            <div className="container">
                <div className="products-style2__top">
                    <div className="row">
                        <div className="col-xl-6 col-lg-6">
                            <div className="products-style2__top-content">
                                <div className="sec-title withtext sec-title-animation animation-style2">
                                    <div className="sub-title">
                                        <div className="icon">
                                            <i className="icon-hat"></i>
                                        </div>
                                        <h4>Products</h4>
                                    </div>
                                    <h2 className="title-animation">Offer Premium Quality Livestock Products</h2>
                                    <div className="text">
                                        <p>Premium Livestock Products - Fresh, natural, and sustainably sourced
                                            dairy, meat, and byproducts from healthy, well-cared-for animals.
                                            Quality you can trust, straight from our farm.</p>
                                    </div>
                                </div>
                                <div className="products-style2__top-content-btn">
                                    <Link className="btn-one" href="/shop">
                                        <i className="icon-arrow"></i>
                                        <span className="txt">All Products</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-6 col-lg-6">
                            <ul className="row">
                                <li className="col-xl-6 col-lg-6 col-md-6">
                                    <div className="single-products-style2">
                                        <div className="single-products-style2__inner">
                                            <div className="single-products-style2__content">
                                                <h3><Link href="/services">Nutritious Cows</Link></h3>
                                                <p>Pure, Fresh & Natural Dairy <br />from Happy Cows.</p>
                                            </div>
                                            <div className="single-products-style2__img">
                                                <Image src="/assets/images/products/products-v2-1.png" alt="Image" width={220} height={166} priority />
                                            </div>
                                        </div>
                                        <div className="single-products-style2__btn">
                                            <Link href="/services">
                                                <i className="icon-arrow"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </li>
                                <li className="col-xl-6 col-lg-6 col-md-6">
                                    <div className="single-products-style2">
                                        <div className="single-products-style2__inner">
                                            <div className="single-products-style2__content">
                                                <h3><Link href="/services">Healthy Goats</Link></h3>
                                                <p>Pure, Fresh & Natural Dairy <br />from Happy Cows.</p>
                                            </div>
                                            <div className="single-products-style2__img">
                                                <Image src="/assets/images/products/products-v2-2.png" alt="Image" width={220} height={166} priority />
                                            </div>
                                        </div>
                                        <div className="single-products-style2__btn">
                                            <Link href="/services">
                                                <i className="icon-arrow"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="products-style2__bottom">
                    <div className="row">
                        <div className="col-xl-6 col-lg-6">
                            <ul className="row">
                                <li className="col-xl-6 col-lg-6 col-md-6">
                                    <div className="single-products-style2">
                                        <div className="single-products-style2__inner">
                                            <div className="single-products-style2__content">
                                                <h3><Link href="/services">Robust Chickens</Link></h3>
                                                <p>Pure, Fresh & Natural Dairy <br />from Happy Cows.</p>
                                            </div>
                                            <div className="single-products-style2__img">
                                                <Image src="/assets/images/products/products-v2-3.png" alt="Image" width={220} height={166} priority />
                                            </div>
                                        </div>
                                        <div className="single-products-style2__btn">
                                            <Link href="/services">
                                                <i className="icon-arrow"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </li>
                                <li className="col-xl-6 col-lg-6 col-md-6">
                                    <div className="single-products-style2">
                                        <div className="single-products-style2__inner">
                                            <div className="single-products-style2__content">
                                                <h3><Link href="/services">Hardy Ducks</Link></h3>
                                                <p>Pure, Fresh & Natural Dairy <br />from Happy Cows.</p>
                                            </div>
                                            <div className="single-products-style2__img">
                                                <Image src="/assets/images/products/products-v2-4.png" alt="Image" width={220} height={166} priority />
                                            </div>
                                        </div>
                                        <div className="single-products-style2__btn">
                                            <Link href="/services">
                                                <i className="icon-arrow"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="col-xl-6 col-lg-6">
                            <div className="products-style2__banner">
                                <div className="products-style2__banner-bg"
                                    style={{ backgroundImage: "url(/assets/images/backgrounds/products-v2-banner__bg.png)" }}>
                                </div>
                                <div className="products-style2__banner-content">
                                    <h2>Have Questions About <br />Our Products?</h2>
                                    <p>
                                        We&apos;re Here to Help! Send Us Your Inquiry Today for Quick<br /> & Reliable
                                        Assistance.
                                    </p>
                                </div>
                                <form id="products-style2__banner-form" name="products-style2_bannerform" action="#"
                                    method="post">
                                    <div className="form-group">
                                        <div className="row">
                                            <div className="col-xl-5 col-lg-5 col-md-6">
                                                <div className="select-box clearfix">
                                                    <CustomSelect
                                                        options={options}
                                                        placeholder="Dairy Products"
                                                        onChange={handleSelectChange}
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-xl-7 col-lg-7 col-md-6">
                                                <div className="select-box clearfix">
                                                    <CustomSelect
                                                        options={options}
                                                        placeholder="Dairy Products"
                                                        onChange={handleSelectChange}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="btn-box">
                                        <button className="btn-one">
                                            <i className="icon-arrow"></i>
                                            <span className="txt">Start Inquiry</span>
                                        </button>
                                        <div className="right">
                                            <div className="icon">
                                                <i className="icon-faq"></i>
                                            </div>
                                            <div className="text">
                                                <p>Know Before Asking</p>
                                                <Link href="faq.html">
                                                    Faq&apos;s
                                                    <i className="icon-arrow-3"></i>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}