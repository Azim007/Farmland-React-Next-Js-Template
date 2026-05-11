"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export const blogPosts = [
  {
    slug: "1",
    image: "/assets/images/blog/blog-v4-1.jpg",
    category: "Crop Cultivation",
    date: "6 Jan - 2025",
    title: "How to Choose the Best Farm Fresh Produce",
    readTime: "4 Mins Read ",
  },
  {
    slug: "2",
    image: "/assets/images/blog/blog-v4-2.jpg",
    category: "Tips & Tricks",
    date: "2 Jan - 2025",
    title: "How to Ensure High-Quality Dairy Production",
    readTime: "5 Mins Read ",
  },
  {
    slug: "3",
    image: "/assets/images/blog/blog-v4-3.jpg",
    category: "farm fresh",
    date: "28 dec - 2024",
    title: "5 Easy Farm-Fresh Recipes to Try Today",
    readTime: "2 Mins Read ",
  },
];


export default function Blog_Section() {
    
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);

    // Lightbox slides (use same images as blog posts)
    const slides = blogPosts.map((post) => ({ src: post.image }));

  return (
    <>
        <section className="blog-style4">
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

                    <div className="col-xl-6 col-lg-6">
                        {blogPosts.slice(0, 1).map((post) => (
                        <div className="blog-style4__left" key={post.slug}>
                            <div className="single-blog-style3">
                                <div className="single-blog-style3__img">
                                    <div className="single-blog-style3__img-inner">
                                        <Image src={post.image as string} alt="Image" width={570} height={650} priority />
                                        <div className="single-blog-style3__img-icon">
                                            <div onClick={() => { setIndex(0); setOpen(true); }} className="lightbox-image">
                                                <i className="icon-resize"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="single-blog-style3__img-top">
                                        <div className="single-blog-style3__img-category">
                                            <h6>{post.category}</h6>
                                        </div><br />
                                        <ul className="single-blog-style3__content-meta">
                                            <li>
                                                <i className="icon-following"></i>
                                                <p>E.Fransis</p>
                                            </li>
                                            <li>
                                                <i className="fa fa-solid fa-calendar-day"></i>
                                                <p>{post.date}</p>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="single-blog-style3__img-content">
                                        <div className="single-blog-style3__img-title">
                                            <h3>
                                                <Link href={`/blog-3/${post.slug}`}>{post.title}</Link>
                                            </h3>
                                        </div>
                                        <div className="single-blog-style3__img-btn">
                                            <Link href={`/blog-3/${post.slug}`}>
                                                <i className="fa fa-regular fa-clock"></i>
                                                {post.readTime}
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        ))}
                    </div>
                    
                    <div className="col-xl-6 col-lg-6">
                        <div className="blog-style4__right">
                            {blogPosts.slice(1).map((post, i) => (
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
                                            <h3><Link href={`/blog-4/${post.slug}`}>{post.title}</Link></h3>
                                        </div>
                                        <div className="blog-style2__btn">
                                            <Link href={`/blog-4/${post.slug}`}>
                                                <i className="fa fa-regular fa-clock"></i>
                                                {post.readTime}
                                            </Link>
                                        </div>
                                    </div>
                                    <div className="blog-style2__single-img">
                                        <Image src={post.image as string} alt="Image" width={230} height={250} priority />
                                        <div className="blog-style2__single-img-overlay-icon">
                                            <div onClick={() => { setIndex(i); setOpen(true); }} className="lightbox-image">
                                                <i className="icon-resize"></i>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            ))}
                        </div>
                    </div>

                </div>
                <div className="blog-style2__btn2 text-center">
                    <Link href="/blog-4">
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