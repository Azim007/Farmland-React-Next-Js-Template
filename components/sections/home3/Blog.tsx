"use client";

import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Image from "next/image";
import Link from "next/link";

export const blogPosts = [
  {
    slug: "1",
    image: "/assets/images/blog/blog-v3-1.jpg",
    category: "Crop Cultivation",
    date: "6 Jan - 2025",
    title: "How to Choose the Best Fresh Produce",
    readTime: "4 Mins Read ",
  },
  {
    slug: "2",
    image: "/assets/images/blog/blog-v3-2.jpg",
    category: "Tips & Tricks",
    date: "2 Jan - 2025",
    title: "The Truth Behind Organic Farming Labels",
    readTime: "5 Mins Read ",
  },
  {
    slug: "3",
    image: "/assets/images/blog/blog-v3-3.jpg",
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
        <section className="blog-style3">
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
                    {blogPosts.map((post, i) => (
                    <div className="col-xl-4 col-lg-6 col-md-6" key={post.slug}>
                        <div className="single-blog-style3">
                            <div className="single-blog-style3__img">
                                <div className="single-blog-style3__img-inner">
                                    <Image src={post.image as string} alt="Image" width={370} height={320} priority />
                                    <div className="single-blog-style3__img-icon">
                                        <div onClick={() => { setIndex(i); setOpen(true); }} className="lightbox-image">
                                            <i className="icon-resize"></i>
                                        </div>
                                    </div>
                                </div>
                                <div className="single-blog-style3__img-top">
                                    <div className="single-blog-style3__img-category">
                                        <h6>{post.category}</h6>
                                    </div>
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