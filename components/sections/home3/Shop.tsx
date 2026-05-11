'use client'
import { useState } from "react"
import Image from "next/image";
import Link from "next/link";
import QuantitySpinner from "@/components/elements/QuantitySpinner";


export default function Shop_Section() {
    const [quantity, setQuantity] = useState(1);
    const [quantity2, setQuantity2] = useState(1);
    const [quantity3, setQuantity3] = useState(1);
    const [quantity4, setQuantity4] = useState(1);
  return (
    <>
        <section className="shop-style1">
            <div className="container">
                <div className="sec-title withtext text-center sec-title-animation animation-style2">
                    <div className="sub-title">
                        <div className="icon">
                            <i className="icon-hat"></i>
                        </div>
                        <h4>Shop Now</h4>
                    </div>
                    <h2 className="title-animation">Experience Farm Freshness</h2>
                    <div className="text">
                        <p>Delivering sustainable, high-quality farming solutions with <br />innovation and care.</p>
                    </div>
                </div>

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
                                            <QuantitySpinner value={quantity} onChange={setQuantity} min={1} max={10} />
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

                <div className="shop-style1__btn text-center">
                    <Link href="/shop">
                        <i className="icon-arrow"></i>
                        View All Products
                    </Link>
                </div>

            </div>
        </section>
    </>
  )
}