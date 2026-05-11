"use client";

import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Image from "next/image";
import Link from "next/link";

import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 1,
    spaceBetween: 30,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    loop: true,

    // Navigation
    navigation: {
        nextEl: '.owl-prev',
        prevEl: '.owl-next',
    },

    breakpoints: {
        320: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        575: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        767: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        991: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        1199: {
            slidesPerView: 3,
            spaceBetween: 75,
        },
        1350: {
            slidesPerView: 3,
            spaceBetween: 75,
        },
    }
}

export const blogPosts = [
  {
    slug: "1",
    image: "/assets/images/blog/blog-v2-1.jpg",
    category: "Dairy & Milk",
    date: "6 Jan - 2025",
    title: "Science Behind Happy and Healthy Dairy Cows",
    readTime: "4 Mins Read ",
  },
  {
    slug: "2",
    image: "/assets/images/blog/blog-v2-2.jpg",
    category: "Tips & Tricks",
    date: "2 Jan - 2025",
    title: "How to Ensure High-Quality Dairy Production",
    readTime: "5 Mins Read ",
  },
  {
    slug: "3",
    image: "/assets/images/blog/blog-v2-3.jpg",
    category: "Poultry Farming",
    date: "28 dec - 2024",
    title: "Raising Free-Range Chickens for Healthier Meat",
    readTime: "2 Mins Read ",
  },
];


export default function Blog_Section() {

    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);

    // Collect all lightbox images in one array
    const slides = [
        { src: "/assets/images/blog/blog-v2-1.jpg" },
        { src: "/assets/images/blog/blog-v2-2.jpg" },
        { src: "/assets/images/blog/blog-v2-3.jpg" },
    ];

  return (
    <>
        <section className="blog-style2">
            <div className="container">
                <div className="sec-title withtext text-center sec-title-animation animation-style2">
                    <div className="sub-title">
                        <div className="icon">
                            <i className="icon-hat"></i>
                        </div>
                        <h4>Blog Post</h4>
                    </div>
                    <h2 className="title-animation">Explore Our Farm Blog</h2>
                    <div className="text">
                        <p>Delivering sustainable, high-quality farming solutions.</p>
                    </div>
                </div>
                <div className="row">
                    <div className="blog-style2__inner">
                        <Swiper {...swiperOptions} className="blog-style2-carousel owl-nav-style-one">
                            <SwiperSlide>
                                {blogPosts.slice(0, 1).map((post) => (
                                <div className="blog-style2__single" key={post.slug}>
                                    <div className="blog-style2__single-inner">
                                        <div className="blog-style2__single-category">
                                            <h6>{post.category}</h6>
                                        </div>
                                        <div className="blog-style2__single-content">
                                            <ul className="blog-style2__meta">
                                                <li>
                                                    <i className="icon-following"></i>
                                                    <p>E.Fransis</p>
                                                </li>
                                                <li>
                                                    <i className="fa fa-solid fa-calendar-day"></i>
                                                    <p>{post.date}</p>
                                                </li>
                                            </ul>
                                            <div className="blog-style2__title">
                                                <h3><Link href={`/blog-2/${post.slug}`}>{post.title}</Link></h3>
                                            </div>
                                            <div className="blog-style2__btn">
                                                <Link href={`/blog-2/${post.slug}`}>
                                                    <i className="fa fa-regular fa-clock"></i>
                                                    {post.readTime}
                                                </Link>
                                            </div>
                                        </div>
                                        <div className="blog-style2__single-img">
                                            <Image src={post.image as string} alt="Image" width={230} height={250} priority/>
                                            <div className="blog-style2__single-img-overlay-icon">
                                                <div onClick={() => { setIndex(0); setOpen(true); }} className="lightbox-image">
                                                    <i className="icon-resize"></i>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                ))}
                            </SwiperSlide>
                            <SwiperSlide>
                                {blogPosts.slice(1, 2).map((post) => (
                                <div className="blog-style2__single" key={post.slug}>
                                    <div className="blog-style2__single-inner">
                                        <div className="blog-style2__single-category">
                                            <h6>{post.category}</h6>
                                        </div>
                                        <div className="blog-style2__single-content">
                                            <ul className="blog-style2__meta">
                                                <li>
                                                    <i className="icon-following"></i>
                                                    <p>k.milton</p>
                                                </li>
                                                <li>
                                                    <i className="fa fa-solid fa-calendar-day"></i>
                                                    <p>{post.date}</p>
                                                </li>
                                            </ul>
                                            <div className="blog-style2__title">
                                                <h3><Link href={`/blog-2/${post.slug}`}>{post.title}</Link></h3>
                                            </div>
                                            <div className="blog-style2__btn">
                                                <Link href={`/blog-2/${post.slug}`}>
                                                    <i className="fa fa-regular fa-clock"></i>
                                                    {post.readTime}
                                                </Link>
                                            </div>
                                        </div>
                                        <div className="blog-style2__single-img">
                                            <Image src={post.image as string} alt="Image" width={230} height={250} priority/>
                                            <div className="blog-style2__single-img-overlay-icon">
                                                <div onClick={() => { setIndex(1); setOpen(true); }} className="lightbox-image">
                                                    <i className="icon-resize"></i>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                ))}
                            </SwiperSlide>
                            <SwiperSlide>
                                {blogPosts.slice(2, 3).map((post) => (
                                <div className="blog-style2__single" key={post.slug}>
                                    <div className="blog-style2__single-inner">
                                        <div className="blog-style2__single-category">
                                            <h6>{post.category}</h6>
                                        </div>
                                        <div className="blog-style2__single-content">
                                            <ul className="blog-style2__meta">
                                                <li>
                                                    <i className="icon-following"></i>
                                                    <p>j.beckham</p>
                                                </li>
                                                <li>
                                                    <i className="fa fa-solid fa-calendar-day"></i>
                                                    <p>{post.date}</p>
                                                </li>
                                            </ul>
                                            <div className="blog-style2__title">
                                                <h3><Link href={`/blog-2/${post.slug}`}>{post.title}</Link>
                                                </h3>
                                            </div>
                                            <div className="blog-style2__btn">
                                                <Link href={`/blog-2/${post.slug}`}>
                                                    <i className="fa fa-regular fa-clock"></i>
                                                    {post.readTime}
                                                </Link>
                                            </div>
                                        </div>
                                        <div className="blog-style2__single-img">
                                            <Image src={post.image as string} alt="Image" width={230} height={250} priority/>
                                            <div className="blog-style2__single-img-overlay-icon">
                                                <div onClick={() => { setIndex(2); setOpen(true); }} className="lightbox-image">
                                                    <i className="icon-resize"></i>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                ))}
                            </SwiperSlide>
                            <SwiperSlide>
                                {blogPosts.slice(0, 1).map((post) => (
                                <div className="blog-style2__single" key={post.slug}>
                                    <div className="blog-style2__single-inner">
                                        <div className="blog-style2__single-category">
                                            <h6>{post.category}</h6>
                                        </div>
                                        <div className="blog-style2__single-content">
                                            <ul className="blog-style2__meta">
                                                <li>
                                                    <i className="icon-following"></i>
                                                    <p>E.Fransis</p>
                                                </li>
                                                <li>
                                                    <i className="fa fa-solid fa-calendar-day"></i>
                                                    <p>{post.date}</p>
                                                </li>
                                            </ul>
                                            <div className="blog-style2__title">
                                                <h3><Link href={`/blog-2/${post.slug}`}>{post.title}</Link></h3>
                                            </div>
                                            <div className="blog-style2__btn">
                                                <Link href={`/blog-2/${post.slug}`}>
                                                    <i className="fa fa-regular fa-clock"></i>
                                                    {post.readTime}
                                                </Link>
                                            </div>
                                        </div>
                                        <div className="blog-style2__single-img">
                                            <Image src={post.image as string} alt="Image" width={230} height={250} priority/>
                                            <div className="blog-style2__single-img-overlay-icon">
                                                <div onClick={() => { setIndex(0); setOpen(true); }} className="lightbox-image">
                                                    <i className="icon-resize"></i>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                ))}
                            </SwiperSlide>
                            <SwiperSlide>
                                {blogPosts.slice(1, 2).map((post) => (
                                <div className="blog-style2__single" key={post.slug}>
                                    <div className="blog-style2__single-inner">
                                        <div className="blog-style2__single-category">
                                            <h6>{post.category}</h6>
                                        </div>
                                        <div className="blog-style2__single-content">
                                            <ul className="blog-style2__meta">
                                                <li>
                                                    <i className="icon-following"></i>
                                                    <p>k.milton</p>
                                                </li>
                                                <li>
                                                    <i className="fa fa-solid fa-calendar-day"></i>
                                                    <p>{post.date}</p>
                                                </li>
                                            </ul>
                                            <div className="blog-style2__title">
                                                <h3><Link href={`/blog-2/${post.slug}`}>{post.title}</Link></h3>
                                            </div>
                                            <div className="blog-style2__btn">
                                                <Link href={`/blog-2/${post.slug}`}>
                                                    <i className="fa fa-regular fa-clock"></i>
                                                    {post.readTime}
                                                </Link>
                                            </div>
                                        </div>
                                        <div className="blog-style2__single-img">
                                            <Image src={post.image as string} alt="Image" width={230} height={250} priority/>
                                            <div className="blog-style2__single-img-overlay-icon">
                                                <div onClick={() => { setIndex(1); setOpen(true); }} className="lightbox-image">
                                                    <i className="icon-resize"></i>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                ))}
                            </SwiperSlide>
                            <SwiperSlide>
                                {blogPosts.slice(2, 3).map((post) => (
                                <div className="blog-style2__single" key={post.slug}>
                                    <div className="blog-style2__single-inner">
                                        <div className="blog-style2__single-category">
                                            <h6>{post.category}</h6>
                                        </div>
                                        <div className="blog-style2__single-content">
                                            <ul className="blog-style2__meta">
                                                <li>
                                                    <i className="icon-following"></i>
                                                    <p>j.beckham</p>
                                                </li>
                                                <li>
                                                    <i className="fa fa-solid fa-calendar-day"></i>
                                                    <p>{post.date}</p>
                                                </li>
                                            </ul>
                                            <div className="blog-style2__title">
                                                <h3><Link href={`/blog-2/${post.slug}`}>{post.title}</Link>
                                                </h3>
                                            </div>
                                            <div className="blog-style2__btn">
                                                <Link href={`/blog-2/${post.slug}`}>
                                                    <i className="fa fa-regular fa-clock"></i>
                                                    {post.readTime}
                                                </Link>
                                            </div>
                                        </div>
                                        <div className="blog-style2__single-img">
                                            <Image src={post.image as string} alt="Image" width={230} height={250} priority/>
                                            <div className="blog-style2__single-img-overlay-icon">
                                                <div onClick={() => { setIndex(2); setOpen(true); }} className="lightbox-image">
                                                    <i className="icon-resize"></i>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                ))}
                            </SwiperSlide>
                            <div className="owl-nav">
                                <button type="button" className="owl-prev"><span className="left icon-arrow-right"></span></button>
                                <button type="button" className="owl-next"><span className="icon-arrow"></span></button>
                            </div>
                        </Swiper>
                    </div>
                </div>
                <div className="blog-style2__btn1 text-center">
                    <Link href="/blog-2">
                        <i className="icon-arrow"></i>
                        View More Post
                    </Link>
                </div>
            </div>
            <Lightbox
                open={open}
                index={index}
                close={() => setOpen(false)}
                slides={slides}
            />
        </section>
    </>
  )
}