
import Layout from "@/components/layout/Layout";
import Testimonials_Section from "@/components/sections/home1/Testimonials";
import Link from "next/link";

export default function Pricing_Page() {

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Pricing" breadcrumbTitleTwo="Pricing">

                <section className="pricing-page-one">
                    <div className="container">
                        <div className="row">
                            
                            <div className="col-xl-4 col-lg-4">
                                <div className="single-pricing-style1">
                                    <div className="single-pricing-style1__icon">
                                        <div className="single-pricing-style1__icon-bg1"
                                            style={{ backgroundImage: "url(/assets/images/backgrounds/pricing-v1-icon__bg1.png)" }}>
                                        </div>
                                        <div className="single-pricing-style1__icon-bg2"
                                            style={{ backgroundImage: "url(/assets/images/backgrounds/pricing-v1-icon__bg2.png)" }}>
                                        </div>
                                        <i className="icon-sun"></i>
                                    </div>
                                    <div className="single-pricing-style1__content">
                                        <div className="single-pricing-style1__content-top">
                                            <h2>$99</h2>
                                            <h3>Farm Starter</h3>
                                        </div>
                                        <ul className="single-pricing-style1__content-list">
                                            <li>
                                                <div className="top">
                                                    <h4>Cow Milk</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>10 liters per month</p>
                                            </li>
                                            <li className="two">
                                                <div className="top">
                                                    <h4>Beef</h4>
                                                    <i className="icon-forbidden-mark"></i>
                                                </div>
                                                <p>Not Included</p>
                                            </li>
                                            <li className="two">
                                                <div className="top">
                                                    <h4>Goat Meat</h4>
                                                    <i className="icon-forbidden-mark"></i>
                                                </div>
                                                <p>Not Included</p>
                                            </li>
                                            <li>
                                                <div className="top">
                                                    <h4>Chicken</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>2 kg per month</p>
                                            </li>
                                            <li className="two">
                                                <div className="top">
                                                    <h4>Dairy Products</h4>
                                                    <i className="icon-forbidden-mark"></i>
                                                </div>
                                                <p>Not Included</p>
                                            </li>
                                            <li>
                                                <div className="top">
                                                    <h4>Eggs</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>30 eggs per month</p>
                                            </li>
                                        </ul>
                                        <div className="single-pricing-style1__content-btn">
                                            <Link className="btn-one" href="#">
                                                <i className="icon-arrow"></i>
                                                <span className="txt">Start Your Order</span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="col-xl-4 col-lg-4">
                                <div className="single-pricing-style1">
                                    <div className="single-pricing-style1__icon">
                                        <div className="single-pricing-style1__icon-bg1"
                                            style={{ backgroundImage: "url(/assets/images/backgrounds/pricing-v1-icon__bg1.png)" }}>
                                        </div>
                                        <div className="single-pricing-style1__icon-bg2"
                                            style={{ backgroundImage: "url(/assets/images/backgrounds/pricing-v1-icon__bg2.png)" }}>
                                        </div>
                                        <i className="icon-star"></i>
                                    </div>
                                    <div className="single-pricing-style1__content">
                                        <div className="single-pricing-style1__content-top">
                                            <h2>$199</h2>
                                            <h3>Farm Best</h3>
                                        </div>
                                        <ul className="single-pricing-style1__content-list">
                                            <li>
                                                <div className="top">
                                                    <h4>Cow Milk</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>25 liters per month</p>
                                            </li>
                                            <li>
                                                <div className="top">
                                                    <h4>Beef</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>5 kg per month</p>
                                            </li>
                                            <li>
                                                <div className="top">
                                                    <h4>Goat Meat</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>3 kg per month</p>
                                            </li>
                                            <li>
                                                <div className="top">
                                                    <h4>Chicken</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>5 kg per mont</p>
                                            </li>
                                            <li className="two">
                                                <div className="top">
                                                    <h4>Dairy Products</h4>
                                                    <i className="icon-forbidden-mark"></i>
                                                </div>
                                                <p>Not Included</p>
                                            </li>
                                            <li>
                                                <div className="top">
                                                    <h4>Eggs</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>50 eggs per month</p>
                                            </li>
                                        </ul>
                                        <div className="single-pricing-style1__content-btn">
                                            <Link className="btn-one" href="#">
                                                <i className="icon-arrow"></i>
                                                <span className="txt">Start Your Order</span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="col-xl-4 col-lg-4">
                                <div className="single-pricing-style1">
                                    <div className="single-pricing-style1__icon">
                                        <div className="single-pricing-style1__icon-bg1"
                                            style={{ backgroundImage: "url(/assets/images/backgrounds/pricing-v1-icon__bg1.png)" }}>
                                        </div>
                                        <div className="single-pricing-style1__icon-bg2"
                                            style={{ backgroundImage: "url(/assets/images/backgrounds/pricing-v1-icon__bg2.png)" }}>
                                        </div>
                                        <i className="icon-moon"></i>
                                    </div>
                                    <div className="single-pricing-style1__content">
                                        <div className="single-pricing-style1__content-top">
                                            <h2>$299</h2>
                                            <h3>Farm Deluxe</h3>
                                        </div>
                                        <ul className="single-pricing-style1__content-list">
                                            <li>
                                                <div className="top">
                                                    <h4>Cow Milk</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>50 liters per month</p>
                                            </li>
                                            <li>
                                                <div className="top">
                                                    <h4>Beef</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>10 kg per month</p>
                                            </li>
                                            <li>
                                                <div className="top">
                                                    <h4>Goat Meat</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>6 kg per month</p>
                                            </li>
                                            <li>
                                                <div className="top">
                                                    <h4>Chicken</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>10 kg per mont</p>
                                            </li>
                                            <li>
                                                <div className="top">
                                                    <h4>Dairy Products</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>Cheese, Yogurt, Butter</p>
                                            </li>
                                            <li>
                                                <div className="top">
                                                    <h4>Eggs</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>50 eggs per month</p>
                                            </li>
                                        </ul>
                                        <div className="single-pricing-style1__content-btn">
                                            <Link className="btn-one" href="#">
                                                <i className="icon-arrow"></i>
                                                <span className="txt">Start Your Order</span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            

                            <div className="col-xl-4 col-lg-4">
                                <div className="single-pricing-style1">
                                    <div className="single-pricing-style1__icon">
                                        <div className="single-pricing-style1__icon-bg1"
                                            style={{ backgroundImage: "url(/assets/images/backgrounds/pricing-v1-icon__bg1.png)" }}>
                                        </div>
                                        <div className="single-pricing-style1__icon-bg2"
                                            style={{ backgroundImage: "url(/assets/images/backgrounds/pricing-v1-icon__bg2.png)" }}>
                                        </div>
                                        <i className="icon-moon"></i>
                                    </div>
                                    <div className="single-pricing-style1__content">
                                        <div className="single-pricing-style1__content-top">
                                            <h2>$299</h2>
                                            <h3>Farm Deluxe</h3>
                                        </div>
                                        <ul className="single-pricing-style1__content-list">
                                            <li>
                                                <div className="top">
                                                    <h4>Cow Milk</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>50 liters per month</p>
                                            </li>
                                            <li>
                                                <div className="top">
                                                    <h4>Beef</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>10 kg per month</p>
                                            </li>
                                            <li>
                                                <div className="top">
                                                    <h4>Goat Meat</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>6 kg per month</p>
                                            </li>
                                            <li>
                                                <div className="top">
                                                    <h4>Chicken</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>10 kg per mont</p>
                                            </li>
                                            <li>
                                                <div className="top">
                                                    <h4>Dairy Products</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>Cheese, Yogurt, Butter</p>
                                            </li>
                                            <li>
                                                <div className="top">
                                                    <h4>Eggs</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>50 eggs per month</p>
                                            </li>
                                        </ul>
                                        <div className="single-pricing-style1__content-btn">
                                            <Link className="btn-one" href="#">
                                                <i className="icon-arrow"></i>
                                                <span className="txt">Start Your Order</span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="col-xl-4 col-lg-4">
                                <div className="single-pricing-style1">
                                    <div className="single-pricing-style1__icon">
                                        <div className="single-pricing-style1__icon-bg1"
                                            style={{ backgroundImage: "url(/assets/images/backgrounds/pricing-v1-icon__bg1.png)" }}>
                                        </div>
                                        <div className="single-pricing-style1__icon-bg2"
                                            style={{ backgroundImage: "url(/assets/images/backgrounds/pricing-v1-icon__bg2.png)" }}>
                                        </div>
                                        <i className="icon-sun"></i>
                                    </div>
                                    <div className="single-pricing-style1__content">
                                        <div className="single-pricing-style1__content-top">
                                            <h2>$99</h2>
                                            <h3>Farm Starter</h3>
                                        </div>
                                        <ul className="single-pricing-style1__content-list">
                                            <li>
                                                <div className="top">
                                                    <h4>Cow Milk</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>10 liters per month</p>
                                            </li>
                                            <li className="two">
                                                <div className="top">
                                                    <h4>Beef</h4>
                                                    <i className="icon-forbidden-mark"></i>
                                                </div>
                                                <p>Not Included</p>
                                            </li>
                                            <li className="two">
                                                <div className="top">
                                                    <h4>Goat Meat</h4>
                                                    <i className="icon-forbidden-mark"></i>
                                                </div>
                                                <p>Not Included</p>
                                            </li>
                                            <li>
                                                <div className="top">
                                                    <h4>Chicken</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>2 kg per month</p>
                                            </li>
                                            <li className="two">
                                                <div className="top">
                                                    <h4>Dairy Products</h4>
                                                    <i className="icon-forbidden-mark"></i>
                                                </div>
                                                <p>Not Included</p>
                                            </li>
                                            <li>
                                                <div className="top">
                                                    <h4>Eggs</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>30 eggs per month</p>
                                            </li>
                                        </ul>
                                        <div className="single-pricing-style1__content-btn">
                                            <Link className="btn-one" href="#">
                                                <i className="icon-arrow"></i>
                                                <span className="txt">Start Your Order</span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="col-xl-4 col-lg-4">
                                <div className="single-pricing-style1">
                                    <div className="single-pricing-style1__icon">
                                        <div className="single-pricing-style1__icon-bg1"
                                            style={{ backgroundImage: "url(/assets/images/backgrounds/pricing-v1-icon__bg1.png)" }}>
                                        </div>
                                        <div className="single-pricing-style1__icon-bg2"
                                            style={{ backgroundImage: "url(/assets/images/backgrounds/pricing-v1-icon__bg2.png)" }}>
                                        </div>
                                        <i className="icon-star"></i>
                                    </div>
                                    <div className="single-pricing-style1__content">
                                        <div className="single-pricing-style1__content-top">
                                            <h2>$199</h2>
                                            <h3>Farm Best</h3>
                                        </div>
                                        <ul className="single-pricing-style1__content-list">
                                            <li>
                                                <div className="top">
                                                    <h4>Cow Milk</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>25 liters per month</p>
                                            </li>
                                            <li>
                                                <div className="top">
                                                    <h4>Beef</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>5 kg per month</p>
                                            </li>
                                            <li>
                                                <div className="top">
                                                    <h4>Goat Meat</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>3 kg per month</p>
                                            </li>
                                            <li>
                                                <div className="top">
                                                    <h4>Chicken</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>5 kg per mont</p>
                                            </li>
                                            <li className="two">
                                                <div className="top">
                                                    <h4>Dairy Products</h4>
                                                    <i className="icon-forbidden-mark"></i>
                                                </div>
                                                <p>Not Included</p>
                                            </li>
                                            <li>
                                                <div className="top">
                                                    <h4>Eggs</h4>
                                                    <i className="icon-checking-mark"></i>
                                                </div>
                                                <p>50 eggs per month</p>
                                            </li>
                                        </ul>
                                        <div className="single-pricing-style1__content-btn">
                                            <Link className="btn-one" href="#">
                                                <i className="icon-arrow"></i>
                                                <span className="txt">Start Your Order</span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                <Testimonials_Section/>

            </Layout>
        </div>
    )
}
