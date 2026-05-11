"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs, Autoplay } from "swiper/modules";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import QuantitySpinner from "@/components/elements/QuantitySpinner";

export default function ShopDetails() {

    const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);

    const [quantity, setQuantity] = useState(1);
    const [quantity1, setQuantity1] = useState(1);
    const [quantity2, setQuantity2] = useState(1);
    const [quantity3, setQuantity3] = useState(1);
    const [quantity4, setQuantity4] = useState(1);

    // tab
    const [activeTab, setActiveTab] = useState("product-type1");
  
  return (
    <>
        <section className="product-details">
            <div className="container">
                <div className="row">
                    <div className="col-lg-6 col-xl-6">
                        <div className="product-details__left">
                            <div className="product-details__left-inner">
                                <div className="product-details__content-box">

                                    {/* 🔹 Main Slider */}
                                    <Swiper
                                    modules={[Navigation, Thumbs, Autoplay]}
                                    loop
                                    speed={1400}
                                    slidesPerView={1}
                                    autoplay={{ delay: 5000 }}
                                    thumbs={{ swiper: thumbsSwiper }}
                                    navigation={{
                                        nextEl: "#product-details__swiper-button-next",
                                        prevEl: "#product-details__swiper-button-prev",
                                    }}
                                    className="swiper-container" // keep your class
                                    >
                                    <SwiperSlide className="swiper-slide">
                                        <div className="product-details__img">
                                        <Image src="/assets/images/shop/product-details-img-v-1.jpg" alt="Image" width={570} height={515} priority />
                                        </div>
                                    </SwiperSlide>

                                    <SwiperSlide className="swiper-slide">
                                        <div className="product-details__img">
                                        <Image src="/assets/images/shop/product-details-img-v-2.jpg" alt="Image" width={570} height={515} priority />
                                        </div>
                                    </SwiperSlide>

                                    <SwiperSlide className="swiper-slide">
                                        <div className="product-details__img">
                                        <Image src="/assets/images/shop/product-details-img-v-3.jpg" alt="Image" width={570} height={515} priority />
                                        </div>
                                    </SwiperSlide>
                                    </Swiper>

                                    {/* Navigation */}
                                    <div className="product-details__nav">
                                    <div
                                        className="swiper-button-prev"
                                        id="product-details__swiper-button-prev"
                                    >
                                        <i className="icon-arrow-right"></i>
                                    </div>

                                    <div
                                        className="swiper-button-next"
                                        id="product-details__swiper-button-next"
                                    >
                                        <i className="icon-arrow"></i>
                                    </div>
                                    </div>
                                </div>

                                {/* 🔹 Thumbnail Slider */}
                                <div className="product-details__thumb-box">
                                    <Swiper
                                    modules={[Thumbs]}
                                    onSwiper={setThumbsSwiper}
                                    slidesPerView={3}
                                    spaceBetween={10}
                                    loop
                                    watchSlidesProgress
                                    className="swiper-container"
                                    >
                                    <SwiperSlide className="swiper-slide">
                                        <div className="product-details__thumb-img">
                                        <Image src="/assets/images/shop/product-details-thumb-img-1.jpg" alt="Image" width={100} height={100} priority />
                                        </div>
                                    </SwiperSlide>

                                    <SwiperSlide className="swiper-slide">
                                        <div className="product-details__thumb-img">
                                        <Image src="/assets/images/shop/product-details-thumb-img-2.jpg" alt="Image" width={100} height={100} priority />
                                        </div>
                                    </SwiperSlide>

                                    <SwiperSlide className="swiper-slide">
                                        <div className="product-details__thumb-img">
                                        <Image src="/assets/images/shop/product-details-thumb-img-3.jpg" alt="Image" width={100} height={100} priority />
                                        </div>
                                    </SwiperSlide>
                                    </Swiper>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-6 col-lg-6">
                        <div className="product-details__right">
                            <div className="product-details__content">
                                <p className="product-details__sub-title">Strawberry</p>
                                <h3 className="product-details__title">Fresh Strawberries</h3>
                                <div className="product-details__rating-and-stock-box">
                                    <div className="product-details__rating-box">
                                        <div className="product-details__rating-icon">
                                            <span className="icon-rate-star-button"></span>
                                        </div>
                                        <p className="product-details__rating-text"> 4.9 out of 5</p>
                                    </div>
                                    <div className="product-details__stock-box">
                                        <div className="product-details__stock-img">
                                            <Image src="/assets/images/icon/product-details-stock-icon.png" alt="Icon" width={16} height={16} priority />
                                        </div>
                                        <p className="product-details__stock-text">In Stock</p>
                                    </div>
                                </div>
                                <div className="product-details__price-box">
                                    <h3 className="product-details__price">$4.49 <span>$5.99</span> </h3>
                                </div>
                                <p className="product-details__text-1">Fresh from the farm, naturally grown with care. Every
                                    harvest is nurtured with dedication, ensuring the highest quality. Enjoy rich
                                    flavors, wholesome goodness, and the taste of purity.</p>
                                <div className="product-quantity-box-outer">
                                    <div className="product-quantity-box">
                                        <div className="single-shop-style1__quantity-input">
                                            <QuantitySpinner value={quantity} onChange={setQuantity} min={2} max={10} />
                                        </div>
                                        <div className="right">
                                            <div className="cart-box">
                                                <button className="btn-one" type="submit">
                                                    <i className="icon-arrow"></i>
                                                    <span className="txt">Add to Cart</span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="product-wishlist-btn">
                                        <Link href="#"><span className="icon-resize"></span></Link>
                                        <Link href="#"><span className="icon-favorite"></span></Link>
                                    </div>
                                </div>
                                <div className="product-details__catagory-and-tag">
                                    <p className="product-details__catagory"> <span>Category:</span> Vegetables, Fruits</p>
                                    <p className="product-details__tag">
                                        <span>Tags:</span>
                                        <Link href="#">Healthy,</Link>
                                        <Link href="#">Organic,</Link>
                                        <Link href="#">Fruits</Link>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        

        <section className="product-details-tab">
            <div className="container">
                <div className="product-details-tab__inner">
                    <div className="products-details-tab-box">

                        <div className="products-details__tab-btn">
                            <ul className="tabs-button-box clearfix">
                                <li className={`tab-btn-item ${activeTab === "product-type1" ? "active-btn-item" : ""}`} onClick={() => setActiveTab("product-type1")}>
                                    <div className="thumb-image-box">
                                        <p>Description</p>
                                    </div>
                                </li>
                                <li className={`tab-btn-item ${activeTab === "product-type2" ? "active-btn-item" : ""}`} onClick={() => setActiveTab("product-type2")}>
                                    <div className="thumb-image-box">
                                        <p>Additional Information</p>
                                    </div>
                                </li>
                                <li className={`tab-btn-item ${activeTab === "product-type3" ? "active-btn-item" : ""}`} onClick={() => setActiveTab("product-type3")}>
                                    <div className="thumb-image-box">
                                        <p>reviews</p>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        <div className="tabs-content-box">
                            {activeTab === "product-type1" && (
                            <div className="tab-content-box-item tab-content-box-item-active fadeIn" id="product-type1">
                                <div className="products-details-tab-content-box-item">
                                    <div className="products-details-single-content-box">
                                        <p className="products-details-single-content-text">Grown with care, harvested with
                                            love, and delivered fresh to you. Our farm embraces sustainable practices,
                                            ensuring nutrient-rich produce full of natural goodness. From crisp
                                            vegetables to juicy fruits, every bite reflects our commitment to quality.
                                            We nurture our crops with eco-friendly farming techniques, preserving the
                                            purity of the soil and the balance of nature. Our dairy and grain products
                                            are produced with the highest standards, providing fresh, wholesome goodness
                                            to your table. Experience the freshness, the rich flavors, and the
                                            farm-to-table difference with every purchase. Taste nature’s best, grown
                                            just for you.</p>
                                    </div>
                                </div>
                            </div>
                            )}

                            {activeTab === "product-type2" && (
                            <div className="tab-content-box-item tab-content-box-item-active fadeIn" id="product-type2">
                                <div className="products-details-tab-content-box-item">
                                    <div className="products-details-single-content-box">
                                        <p className="products-details-single-content-text">Grown with care, harvested with
                                            love, and delivered fresh to you. Our farm embraces sustainable practices,
                                            ensuring nutrient-rich produce full of natural goodness. From crisp
                                            vegetables to juicy fruits, every bite reflects our commitment to quality.
                                            We nurture our crops with eco-friendly farming techniques, preserving the
                                            purity of the soil and the balance of nature. Our dairy and grain products
                                            are produced with the highest standards, providing fresh, wholesome goodness
                                            to your table. Experience the freshness, the rich flavors, and the
                                            farm-to-table difference with every purchase. Taste nature’s best, grown
                                            just for you.</p>
                                    </div>
                                </div>
                            </div>
                            )}

                            {activeTab === "product-type3" && (
                            <div className="tab-content-box-item tab-content-box-item-active fadeIn" id="product-type3">
                                <div className="products-details-tab-content-box-item">
                                    <div className="products-details-single-content-box two">
                                        
                                        <div className="product-reviews-box">
                                            <div className="title-box">
                                                <h2>Reviews</h2>
                                                <div className="border-box"></div>
                                            </div>
                                            <ul>
                                                <li>
                                                    <div className="inner">
                                                        <div className="img-box">
                                                            <Image src="/assets/images/shop/product-reviewer-1.jpg" alt="Image" width={70} height={70} priority />
                                                        </div>
                                                        <div className="content-box">
                                                            <ul className="rating-icon">
                                                                <li>
                                                                    <i className="icon-star"></i>
                                                                    <i className="icon-star"></i>
                                                                    <i className="icon-star"></i>
                                                                    <i className="icon-star"></i>
                                                                    <i className="icon-star"></i>
                                                                    <i className="icon-star"></i>
                                                                </li>
                                                            </ul>
                                                            <h3>Isaac Herman, <span>Mar 10, 2024</span></h3>
                                                            <p>Shrinking from toil and pain. These cases are perfectly
                                                                simple
                                                                and easy to distinguish in a free hour.</p>
                                                        </div>
                                                    </div>
                                                </li>

                                                <li>
                                                    <div className="inner">
                                                        <div className="img-box">
                                                            <Image src="/assets/images/shop/product-reviewer-2.jpg" alt="Image" width={70} height={70} priority />
                                                        </div>
                                                        <div className="content-box">
                                                            <ul className="rating-icon">
                                                                <li>
                                                                    <i className="icon-star"></i>
                                                                    <i className="icon-star"></i>
                                                                    <i className="icon-star"></i>
                                                                    <i className="icon-star"></i>
                                                                    <i className="icon-star"></i>
                                                                    <i className="icon-star"></i>
                                                                </li>
                                                            </ul>
                                                            <h3>William Cobus, <span>Mar 10, 2024</span></h3>
                                                            <p>Have to be repudiated and annoyances accepted. The wise
                                                                man therefore
                                                                always holds in these matters.</p>
                                                        </div>
                                                    </div>
                                                </li>
                                            </ul>
                                        </div>
                                        
                                        <div className="product-form-box">
                                            <div className="title-box">
                                                <h2>Comments</h2>
                                                <div className="border-box"></div>
                                            </div>
                                            <div className="text">
                                                <p>Your email address will not be published. Required fields are marked
                                                    *</p>
                                            </div>

                                            <form id="contact-form-two" name="contact_form" className="default-form2"
                                                action="assets/inc/sendmail.php" method="post">
                                                <div className="row">
                                                    <div className="col-xl-6 col-lg-12 col-md-12">
                                                        <div className="input-box">
                                                            <input type="text" name="ffname"
                                                                placeholder="Name *" required aria-required="true" />
                                                        </div>
                                                    </div>

                                                    <div className="col-xl-6 col-lg-12 col-md-12">
                                                        <div className="input-box">
                                                            <input type="email" name="email"
                                                                placeholder="Email *" required aria-required="true" />
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="row">
                                                    <div className="col-xl-12 col-lg-12 col-md-12">
                                                        <div className="input-box">
                                                            <textarea name="form_message" id="formMessage"
                                                                placeholder="Comments"
                                                                aria-required="true"></textarea>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="row">
                                                    <div className="col-lg-12">
                                                        <div className="product-form-box-checkbox">
                                                            <div className="inner">
                                                                <input type="checkbox" name="remember" id="tag" />
                                                                <label htmlFor="tag"><span></span>Save my details in this
                                                                    browser for
                                                                    the next time I comment.</label>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="row">
                                                    <div className="col-xl-12">
                                                        <div className="button-box">
                                                            <button className="btn-one" type="submit"
                                                                data-loading-text="Please wait...">
                                                                <i className="icon-arrow"></i>
                                                                <span className="txt">Submit Now</span>
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
        

        <section className="related-product">
            <div className="container">
                <h2 className="related-product__title">Related Products</h2>
                <div className="row">
                    
                    <div className="col-xl-3 col-lg-6 col-md-6">
                        <div className="single-shop-style1">
                            <div className="single-shop-style1__inner">
                                <div className="single-shop-style1__img">
                                    <Image src="/assets/images/shop/sop-v1-1.png" alt="Image" width={268} height={170} priority />
                                </div>
                                <div className="single-shop-style1__content">
                                    <div className="single-shop-style1__content-text">
                                        <p>Cruciferous</p>
                                        <h4><Link href="/shop-details">Green Cabbage</Link></h4>
                                    </div>
                                    <div className="single-shop-style1__quantity">
                                        <div className="single-shop-style1__quantity-price">
                                            <p>$4.49 <del>$5.99</del></p>
                                        </div>
                                        <div className="single-shop-style1__quantity-input">
                                            <QuantitySpinner value={quantity1} onChange={setQuantity1} min={1} max={10} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <ul className="single-shop-style1__icon">
                                <li>
                                    <Link href="/cart">
                                        <i className="icon-empty-cart">
                                            <span className="text">Add to Cart</span>
                                        </i>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/shop-details">
                                        <i className="icon-show">
                                            <span className="text">Quick View</span>
                                        </i>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/shop-details">
                                        <i className="icon-favorite">
                                            <span className="text">Add Wishlist</span>
                                        </i>
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    

                    <div className="col-xl-3 col-lg-6 col-md-6">
                        <div className="single-shop-style1">
                            <div className="single-shop-style1__inner">
                                <div className="single-shop-style1__img">
                                    <Image src="/assets/images/shop/sop-v1-2.png" alt="Image" width={268} height={170} priority />
                                </div>
                                <div className="single-shop-style1__content">
                                    <div className="single-shop-style1__content-text">
                                        <p>Corn & Starchy</p>
                                        <h4><Link href="/shop-details">Sweet Corn</Link></h4>
                                    </div>
                                    <div className="single-shop-style1__quantity">
                                        <div className="single-shop-style1__quantity-price">
                                            <p>$6.00 <del>$6.99</del></p>
                                        </div>
                                        <div className="single-shop-style1__quantity-input">
                                            <QuantitySpinner value={quantity2} onChange={setQuantity2} min={1} max={10} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <ul className="single-shop-style1__icon">
                                <li>
                                    <Link href="/cart">
                                        <i className="icon-empty-cart">
                                            <span className="text">Add to Cart</span>
                                        </i>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/shop-details">
                                        <i className="icon-show">
                                            <span className="text">Quick View</span>
                                        </i>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/shop-details">
                                        <i className="icon-favorite">
                                            <span className="text">Add Wishlist</span>
                                        </i>
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    

                    <div className="col-xl-3 col-lg-6 col-md-6">
                        <div className="single-shop-style1">
                            <div className="single-shop-style1__inner">
                                <div className="single-shop-style1__img">
                                    <Image src="/assets/images/shop/sop-v1-3.png" alt="Image" width={268} height={170} priority />
                                </div>
                                <div className="single-shop-style1__content">
                                    <div className="single-shop-style1__content-text">
                                        <p>Dairy</p>
                                        <h4><Link href="/shop-details">Cow Fresh Milk (1L)</Link></h4>
                                    </div>
                                    <div className="single-shop-style1__quantity">
                                        <div className="single-shop-style1__quantity-price">
                                            <p>$1.08</p>
                                        </div>
                                        <div className="single-shop-style1__quantity-input">
                                            <QuantitySpinner value={quantity3} onChange={setQuantity3} min={1} max={10} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <ul className="single-shop-style1__icon">
                                <li>
                                    <Link href="/cart">
                                        <i className="icon-empty-cart">
                                            <span className="text">Add to Cart</span>
                                        </i>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/shop-details">
                                        <i className="icon-show">
                                            <span className="text">Quick View</span>
                                        </i>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/shop-details">
                                        <i className="icon-favorite">
                                            <span className="text">Add Wishlist</span>
                                        </i>
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    

                    <div className="col-xl-3 col-lg-6 col-md-6">
                        <div className="single-shop-style1">
                            <div className="single-shop-style1__inner">
                                <div className="single-shop-style1__img">
                                    <Image src="/assets/images/shop/sop-v1-4.png" alt="Image" width={268} height={170} priority />
                                </div>
                                <div className="single-shop-style1__content">
                                    <div className="single-shop-style1__content-text">
                                        <p>Poultry & Egg</p>
                                        <h4><Link href="/shop-details">Chicken Eggs (12P)</Link></h4>
                                    </div>
                                    <div className="single-shop-style1__quantity">
                                        <div className="single-shop-style1__quantity-price">
                                            <p>$8.99</p>
                                        </div>
                                        <div className="single-shop-style1__quantity-input">
                                            <QuantitySpinner value={quantity4} onChange={setQuantity4} min={1} max={10} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <ul className="single-shop-style1__icon">
                                <li>
                                    <Link href="/cart">
                                        <i className="icon-empty-cart">
                                            <span className="text">Add to Cart</span>
                                        </i>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/shop-details">
                                        <i className="icon-show">
                                            <span className="text">Quick View</span>
                                        </i>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/shop-details">
                                        <i className="icon-favorite">
                                            <span className="text">Add Wishlist</span>
                                        </i>
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}