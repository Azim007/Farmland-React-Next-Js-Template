'use client'
import { useState } from "react"
import Image from "next/image";
import Link from "next/link";
import QuantitySpinner from "@/components/elements/QuantitySpinner";
import PriceRangeSlider from "@/components/elements/PriceRangeSlider"

export default function ProductPage() {

    const [quantity, setQuantity] = useState(1);
    const [quantity2, setQuantity2] = useState(1);
    const [quantity3, setQuantity3] = useState(1);
    const [quantity4, setQuantity4] = useState(1);
    const [quantity5, setQuantity5] = useState(1);
    const [quantity6, setQuantity6] = useState(1);
    const [quantity7, setQuantity7] = useState(1);
    const [quantity8, setQuantity8] = useState(1);
    const [quantity9, setQuantity9] = useState(1);
    const [quantity10, setQuantity10] = useState(1);
    const [quantity11, setQuantity11] = useState(1);
    const [quantity12, setQuantity12] = useState(1);
  
  return (
    <>
        <section className="product-page">
            <div className="container">
                <div className="row">
                    <div className="col-xl-4 col-lg-5">
                        <div className="product-page__left">
                            <div className="product-page__sidebar">
                                
                                <div className="product-page__sidebar-search-box product-page__sidebar-single">
                                    <div className="product-page__sidebar-title-box">
                                        <div className="icon">
                                            <span className="icon-hat"></span>
                                        </div>
                                        <div className="title">
                                            <h4>Search</h4>
                                        </div>
                                    </div>
                                    <form className="search-form" action="#">
                                        <input placeholder="Search..." type="text" />
                                        <button type="submit">
                                            <i className="icon-search"></i>
                                        </button>
                                    </form>
                                </div>
                                
                                <div className="product-page__sidebar-categories-box product-page__sidebar-single">
                                    <div className="product-page__sidebar-title-box">
                                        <div className="icon">
                                            <span className="icon-hat"></span>
                                        </div>
                                        <div className="title">
                                            <h4>Post Categories</h4>
                                        </div>
                                    </div>
                                    <div className="product-page__sidebar-categories-list-box">
                                        <ul className="product-page__sidebar-categories-list">
                                            <li><Link href="#">Crop Cultivation <span>(4)</span> </Link></li>
                                            <li className="active"><Link href="#">Tips & Tricks <span>(4)</span> </Link></li>
                                            <li><Link href="#">Technology <span>(4)</span> </Link></li>
                                            <li><Link href="#">Success Stories <span>(4)</span> </Link></li>
                                            <li><Link href="#">Livestock Farm <span>(4)</span> </Link></li>
                                            <li><Link href="#">Animal care <span>(4)</span> </Link></li>
                                            <li><Link href="#">Natural & Organic <span>(4)</span> </Link></li>
                                        </ul>
                                    </div>
                                </div>
                                
                                <div className="product-page__sidebar-price-filter-box product-page__sidebar-single">
                                    <div className="product-page__sidebar-title-box">
                                        <div className="icon">
                                            <span className="icon-hat"></span>
                                        </div>
                                        <div className="title">
                                            <h4>Filter by Price</h4>
                                        </div>
                                    </div>
                                    <div className="price-ranger">
                                        <div id="slider-range"></div>
                                        <div className="ranger-min-max-block">
                                            <PriceRangeSlider/>
                                            <div className="right">
                                                <input type="submit" value="Filter" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="product-page__sidebar-recent-post-box product-page__sidebar-single">
                                    <div className="product-page__sidebar-title-box">
                                        <div className="icon">
                                            <span className="icon-hat"></span>
                                        </div>
                                        <div className="title">
                                            <h4>Recent Posts</h4>
                                        </div>
                                    </div>
                                    <div className="product-page__sidebar-recent-post__list-box">
                                        <ul className="product-page__sidebar-recent-post__list">
                                            <li>
                                                <div className="product-page__sidebar-recent-post-img">
                                                    <Image src="/assets/images/shop/product-page-sidebar-recent-post-1-1.jpg" alt="Image" width={75} height={75} priority />
                                                </div>
                                                <div className="product-page__sidebar-recent-post-content">
                                                    <div className="product-page__sidebar-recent-post-date-box">
                                                        <div className="product-page__sidebar-recent-post-date-icon-box">
                                                            <div className="icon">
                                                                <span className="fas fa-calendar-alt"></span>
                                                            </div>
                                                            <div className="text">
                                                                <p>28 dec - 2024</p>
                                                            </div>
                                                        </div>
                                                        <h5 className="product-page__sidebar-recent-post-date-title"><Link
                                                                href="#">Growing naturally and full of flavor.</Link></h5>
                                                    </div>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="product-page__sidebar-recent-post-img">
                                                    <Image src="/assets/images/shop/product-page-sidebar-recent-post-1-2.jpg" alt="Image" width={75} height={75} priority />
                                                </div>
                                                <div className="product-page__sidebar-recent-post-content">
                                                    <div className="product-page__sidebar-recent-post-date-box">
                                                        <div className="product-page__sidebar-recent-post-date-icon-box">
                                                            <div className="icon">
                                                                <span className="fas fa-calendar-alt"></span>
                                                            </div>
                                                            <div className="text">
                                                                <p>28 dec - 2024</p>
                                                            </div>
                                                        </div>
                                                        <h5 className="product-page__sidebar-recent-post-date-title"><Link
                                                                href="#">Naturally farmed, incredibly fresh..</Link></h5>
                                                    </div>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="product-page__sidebar-recent-post-img">
                                                    <Image src="/assets/images/shop/product-page-sidebar-recent-post-1-3.jpg" alt="Image" width={75} height={75} priority />
                                                </div>
                                                <div className="product-page__sidebar-recent-post-content">
                                                    <div className="product-page__sidebar-recent-post-date-box">
                                                        <div className="product-page__sidebar-recent-post-date-icon-box">
                                                            <div className="icon">
                                                                <span className="fas fa-calendar-alt"></span>
                                                            </div>
                                                            <div className="text">
                                                                <p>28 dec - 2024</p>
                                                            </div>
                                                        </div>
                                                        <h5 className="product-page__sidebar-recent-post-date-title"><Link
                                                                href="#">Nature&apos;s best, farmfresh flavors..</Link></h5>
                                                    </div>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="product-page__sidebar-recent-post-img">
                                                    <Image src="/assets/images/shop/product-page-sidebar-recent-post-1-4.jpg" alt="Image" width={75} height={75} priority />
                                                </div>
                                                <div className="product-page__sidebar-recent-post-content">
                                                    <div className="product-page__sidebar-recent-post-date-box">
                                                        <div className="product-page__sidebar-recent-post-date-icon-box">
                                                            <div className="icon">
                                                                <span className="fas fa-calendar-alt"></span>
                                                            </div>
                                                            <div className="text">
                                                                <p>28 dec - 2024</p>
                                                            </div>
                                                        </div>
                                                        <h5 className="product-page__sidebar-recent-post-date-title"><Link
                                                                href="#">Fresh from nature, full of goodness..</Link></h5>
                                                    </div>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                
                                <div className="product-page__sidebar-recent-post-box product-page__sidebar-single">
                                    <div className="product-page__sidebar-title-box">
                                        <div className="icon">
                                            <span className="icon-hat"></span>
                                        </div>
                                        <div className="title">
                                            <h4>Tags</h4>
                                        </div>
                                    </div>
                                    <div className="product-page__sidebar-tag">
                                        <Link href="#">Aggrotech</Link>
                                        <Link href="#">Sustainability</Link>
                                        <Link href="#">Organic</Link>
                                        <Link href="#">Crop</Link>
                                        <Link href="#">Grain</Link>
                                        <Link href="#">Agro</Link>
                                        <Link href="#">Cultivation</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-8 col-lg-7">
                        <div className="product-page__right">
                            <div className="row">

                                <div className="col-xl-4 col-lg-6 col-md-6">
                                    <div className="single-shop-style1">
                                        <div className="single-shop-style1__inner">
                                            <div className="single-shop-style1__img">
                                                <Image src="/assets/images/shop/sop-v1-1.png" alt="Image" width={268} height={170} priority />
                                            </div>
                                            <div className="single-shop-style1__content">
                                                <div className="single-shop-style1__content-text">
                                                    <p>Cruciferous</p>
                                                    <h4><Link href="shop-details.html">Green Cabbage</Link></h4>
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
                                                <Link href="cart.html">
                                                    <i className="icon-empty-cart">
                                                        <span className="text">Add to Cart</span>
                                                    </i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="shop-details.html">
                                                    <i className="icon-show">
                                                        <span className="text">Quick View</span>
                                                    </i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="shop-details.html">
                                                    <i className="icon-favorite">
                                                        <span className="text">Add Wishlist</span>
                                                    </i>
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                
                                <div className="col-xl-4 col-lg-6 col-md-6">
                                    <div className="single-shop-style1">
                                        <div className="single-shop-style1__inner">
                                            <div className="single-shop-style1__img">
                                                <Image src="/assets/images/shop/sop-v1-2.png" alt="Image" width={268} height={170} priority />
                                            </div>
                                            <div className="single-shop-style1__content">
                                                <div className="single-shop-style1__content-text">
                                                    <p>Corn & Starchy</p>
                                                    <h4><Link href="shop-details.html">Sweet Corn</Link></h4>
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
                                                <Link href="cart.html">
                                                    <i className="icon-empty-cart">
                                                        <span className="text">Add to Cart</span>
                                                    </i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="shop-details.html">
                                                    <i className="icon-show">
                                                        <span className="text">Quick View</span>
                                                    </i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="shop-details.html">
                                                    <i className="icon-favorite">
                                                        <span className="text">Add Wishlist</span>
                                                    </i>
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                
                                <div className="col-xl-4 col-lg-6 col-md-6">
                                    <div className="single-shop-style1">
                                        <div className="single-shop-style1__inner">
                                            <div className="single-shop-style1__img">
                                                <Image src="/assets/images/shop/sop-v1-3.png" alt="Image" width={268} height={170} priority />
                                            </div>
                                            <div className="single-shop-style1__content">
                                                <div className="single-shop-style1__content-text">
                                                    <p>Dairy</p>
                                                    <h4><Link href="shop-details.html">Cow Fresh Milk (1L)</Link></h4>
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
                                                <Link href="cart.html">
                                                    <i className="icon-empty-cart">
                                                        <span className="text">Add to Cart</span>
                                                    </i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="shop-details.html">
                                                    <i className="icon-show">
                                                        <span className="text">Quick View</span>
                                                    </i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="shop-details.html">
                                                    <i className="icon-favorite">
                                                        <span className="text">Add Wishlist</span>
                                                    </i>
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                
                                <div className="col-xl-4 col-lg-6 col-md-6">
                                    <div className="single-shop-style1">
                                        <div className="single-shop-style1__inner">
                                            <div className="single-shop-style1__img">
                                                <Image src="/assets/images/shop/sop-v1-4.png" alt="Image" width={268} height={170} priority />
                                            </div>
                                            <div className="single-shop-style1__content">
                                                <div className="single-shop-style1__content-text">
                                                    <p>Poultry & Egg</p>
                                                    <h4><Link href="shop-details.html">Chicken Eggs (12P)</Link></h4>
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
                                                <Link href="cart.html">
                                                    <i className="icon-empty-cart">
                                                        <span className="text">Add to Cart</span>
                                                    </i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="shop-details.html">
                                                    <i className="icon-show">
                                                        <span className="text">Quick View</span>
                                                    </i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="shop-details.html">
                                                    <i className="icon-favorite">
                                                        <span className="text">Add Wishlist</span>
                                                    </i>
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                
                                <div className="col-xl-4 col-lg-6 col-md-6">
                                    <div className="single-shop-style1">
                                        <div className="single-shop-style1__inner">
                                            <div className="single-shop-style1__img">
                                                <Image src="/assets/images/shop/sop-v1-5.png" alt="Image" width={268} height={170} priority />
                                            </div>
                                            <div className="single-shop-style1__content">
                                                <div className="single-shop-style1__content-text">
                                                    <p>Cereal</p>
                                                    <h4><Link href="shop-details.html">Wheat Flour (12KG)</Link></h4>
                                                </div>
                                                <div className="single-shop-style1__quantity">
                                                    <div className="single-shop-style1__quantity-price">
                                                        <p>$24.00</p>
                                                    </div>
                                                    <div className="single-shop-style1__quantity-input">
                                                        <QuantitySpinner value={quantity5} onChange={setQuantity5} min={1} max={10} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <ul className="single-shop-style1__icon">
                                            <li>
                                                <Link href="cart.html">
                                                    <i className="icon-empty-cart">
                                                        <span className="text">Add to Cart</span>
                                                    </i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="shop-details.html">
                                                    <i className="icon-show">
                                                        <span className="text">Quick View</span>
                                                    </i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="shop-details.html">
                                                    <i className="icon-favorite">
                                                        <span className="text">Add Wishlist</span>
                                                    </i>
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                
                                <div className="col-xl-4 col-lg-6 col-md-6">
                                    <div className="single-shop-style1">
                                        <div className="single-shop-style1__inner">
                                            <div className="single-shop-style1__img">
                                                <Image src="/assets/images/shop/sop-v1-6.png" alt="Image" width={268} height={170} priority />
                                            </div>
                                            <div className="single-shop-style1__content">
                                                <div className="single-shop-style1__content-text">
                                                    <p>Vegetables</p>
                                                    <h4><Link href="#">Fresh Broccoli</Link></h4>
                                                </div>
                                                <div className="single-shop-style1__quantity">
                                                    <div className="single-shop-style1__quantity-price">
                                                        <p>$3.99</p>
                                                    </div>
                                                    <div className="single-shop-style1__quantity-input">
                                                        <QuantitySpinner value={quantity6} onChange={setQuantity6} min={1} max={10} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <ul className="single-shop-style1__icon">
                                            <li>
                                                <Link href="cart.html">
                                                    <i className="icon-empty-cart">
                                                        <span className="text">Add to Cart</span>
                                                    </i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="shop-details.html">
                                                    <i className="icon-show">
                                                        <span className="text">Quick View</span>
                                                    </i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="shop-details.html">
                                                    <i className="icon-favorite">
                                                        <span className="text">Add Wishlist</span>
                                                    </i>
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                
                                <div className="col-xl-4 col-lg-6 col-md-6">
                                    <div className="single-shop-style1">
                                        <div className="single-shop-style1__inner">
                                            <div className="single-shop-style1__img">
                                                <Image src="/assets/images/shop/sop-v1-7.png" alt="Image" width={268} height={170} priority />
                                            </div>
                                            <div className="single-shop-style1__content">
                                                <div className="single-shop-style1__content-text">
                                                    <p>Carrot</p>
                                                    <h4><Link href="shop-details.html">Crisp Carrots</Link></h4>
                                                </div>
                                                <div className="single-shop-style1__quantity">
                                                    <div className="single-shop-style1__quantity-price">
                                                        <p>$1.08</p>
                                                    </div>
                                                    <div className="single-shop-style1__quantity-input">
                                                        <QuantitySpinner value={quantity7} onChange={setQuantity7} min={1} max={10} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <ul className="single-shop-style1__icon">
                                            <li>
                                                <Link href="cart.html">
                                                    <i className="icon-empty-cart">
                                                        <span className="text">Add to Cart</span>
                                                    </i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="shop-details.html">
                                                    <i className="icon-show">
                                                        <span className="text">Quick View</span>
                                                    </i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="shop-details.html">
                                                    <i className="icon-favorite">
                                                        <span className="text">Add Wishlist</span>
                                                    </i>
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                
                                <div className="col-xl-4 col-lg-6 col-md-6">
                                    <div className="single-shop-style1">
                                        <div className="single-shop-style1__inner">
                                            <div className="single-shop-style1__img">
                                                <Image src="/assets/images/shop/sop-v1-8.png" alt="Image" width={268} height={170} priority />
                                            </div>
                                            <div className="single-shop-style1__content">
                                                <div className="single-shop-style1__content-text">
                                                    <p>Strawberry</p>
                                                    <h4><Link href="shop-details.html">Fresh Strawberries</Link></h4>
                                                </div>
                                                <div className="single-shop-style1__quantity">
                                                    <div className="single-shop-style1__quantity-price">
                                                        <p>$4.49 <del>$5.99</del></p>
                                                    </div>
                                                    <div className="single-shop-style1__quantity-input">
                                                        <QuantitySpinner value={quantity8} onChange={setQuantity8} min={1} max={10} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <ul className="single-shop-style1__icon">
                                            <li>
                                                <Link href="cart.html">
                                                    <i className="icon-empty-cart">
                                                        <span className="text">Add to Cart</span>
                                                    </i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="shop-details.html">
                                                    <i className="icon-show">
                                                        <span className="text">Quick View</span>
                                                    </i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="shop-details.html">
                                                    <i className="icon-favorite">
                                                        <span className="text">Add Wishlist</span>
                                                    </i>
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                
                                <div className="col-xl-4 col-lg-6 col-md-6">
                                    <div className="single-shop-style1">
                                        <div className="single-shop-style1__inner">
                                            <div className="single-shop-style1__img">
                                                <Image src="/assets/images/shop/sop-v1-9.png" alt="Image" width={268} height={170} priority />
                                            </div>
                                            <div className="single-shop-style1__content">
                                                <div className="single-shop-style1__content-text">
                                                    <p>Cheese</p>
                                                    <h4><Link href="shop-details.html">Creamy Cheese</Link></h4>
                                                </div>
                                                <div className="single-shop-style1__quantity">
                                                    <div className="single-shop-style1__quantity-price">
                                                        <p>$4.49 <del>$5.99</del></p>
                                                    </div>
                                                    <div className="single-shop-style1__quantity-input">
                                                        <QuantitySpinner value={quantity9} onChange={setQuantity9} min={1} max={10} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <ul className="single-shop-style1__icon">
                                            <li>
                                                <Link href="cart.html">
                                                    <i className="icon-empty-cart">
                                                        <span className="text">Add to Cart</span>
                                                    </i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="shop-details.html">
                                                    <i className="icon-show">
                                                        <span className="text">Quick View</span>
                                                    </i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="shop-details.html">
                                                    <i className="icon-favorite">
                                                        <span className="text">Add Wishlist</span>
                                                    </i>
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                
                                <div className="col-xl-4 col-lg-6 col-md-6">
                                    <div className="single-shop-style1">
                                        <div className="single-shop-style1__inner">
                                            <div className="single-shop-style1__img">
                                                <Image src="/assets/images/shop/sop-v1-10.png" alt="Image" width={268} height={170} priority />
                                            </div>
                                            <div className="single-shop-style1__content">
                                                <div className="single-shop-style1__content-text">
                                                    <p>Grapes</p>
                                                    <h4><Link href="shop-details.html">Juicy Grapes</Link></h4>
                                                </div>
                                                <div className="single-shop-style1__quantity">
                                                    <div className="single-shop-style1__quantity-price">
                                                        <p>$4.49 <del>$5.99</del></p>
                                                    </div>
                                                    <div className="single-shop-style1__quantity-input">
                                                        <QuantitySpinner value={quantity10} onChange={setQuantity10} min={1} max={10} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <ul className="single-shop-style1__icon">
                                            <li>
                                                <Link href="cart.html">
                                                    <i className="icon-empty-cart">
                                                        <span className="text">Add to Cart</span>
                                                    </i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="shop-details.html">
                                                    <i className="icon-show">
                                                        <span className="text">Quick View</span>
                                                    </i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="shop-details.html">
                                                    <i className="icon-favorite">
                                                        <span className="text">Add Wishlist</span>
                                                    </i>
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                
                                <div className="col-xl-4 col-lg-6 col-md-6">
                                    <div className="single-shop-style1">
                                        <div className="single-shop-style1__inner">
                                            <div className="single-shop-style1__img">
                                                <Image src="/assets/images/shop/sop-v1-11.png" alt="Image" width={268} height={170} priority />
                                            </div>
                                            <div className="single-shop-style1__content">
                                                <div className="single-shop-style1__content-text">
                                                    <p>Almonds</p>
                                                    <h4><Link href="shop-details.html">Crunchy Almonds</Link></h4>
                                                </div>
                                                <div className="single-shop-style1__quantity">
                                                    <div className="single-shop-style1__quantity-price">
                                                        <p>$4.49 <del>$5.99</del></p>
                                                    </div>
                                                    <div className="single-shop-style1__quantity-input">
                                                        <QuantitySpinner value={quantity11} onChange={setQuantity11} min={1} max={10} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <ul className="single-shop-style1__icon">
                                            <li>
                                                <Link href="cart.html">
                                                    <i className="icon-empty-cart">
                                                        <span className="text">Add to Cart</span>
                                                    </i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="shop-details.html">
                                                    <i className="icon-show">
                                                        <span className="text">Quick View</span>
                                                    </i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="shop-details.html">
                                                    <i className="icon-favorite">
                                                        <span className="text">Add Wishlist</span>
                                                    </i>
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                
                                <div className="col-xl-4 col-lg-6 col-md-6">
                                    <div className="single-shop-style1">
                                        <div className="single-shop-style1__inner">
                                            <div className="single-shop-style1__img">
                                                <Image src="/assets/images/shop/sop-v1-1.png" alt="Image" width={268} height={170} priority />
                                            </div>
                                            <div className="single-shop-style1__content">
                                                <div className="single-shop-style1__content-text">
                                                    <p>Cruciferous</p>
                                                    <h4><Link href="shop-details.html">Green Cabbage</Link></h4>
                                                </div>
                                                <div className="single-shop-style1__quantity">
                                                    <div className="single-shop-style1__quantity-price">
                                                        <p>$4.49 <del>$5.99</del></p>
                                                    </div>
                                                    <div className="single-shop-style1__quantity-input">
                                                        <QuantitySpinner value={quantity12} onChange={setQuantity12} min={1} max={10} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <ul className="single-shop-style1__icon">
                                            <li>
                                                <Link href="cart.html">
                                                    <i className="icon-empty-cart">
                                                        <span className="text">Add to Cart</span>
                                                    </i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="shop-details.html">
                                                    <i className="icon-show">
                                                        <span className="text">Quick View</span>
                                                    </i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="shop-details.html">
                                                    <i className="icon-favorite">
                                                        <span className="text">Add Wishlist</span>
                                                    </i>
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <ul className="styled-pagination pdtop30 clearfix">
                                <li className="arrow prev">
                                    <Link href="#"><span className="icon-arrow right left"></span></Link>
                                </li>
                                <li className="active"><Link href="#">01</Link></li>
                                <li><Link href="#">02</Link></li>
                                <li><Link href="#">03</Link></li>
                                <li className="arrow next">
                                    <Link href="#"><span className="icon-arrow right"></span></Link>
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