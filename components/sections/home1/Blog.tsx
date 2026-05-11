import Image from "next/image";
import Link from "next/link";

export const blogPosts = [
  {
    slug: "1",
    image: "/assets/images/blog/blog-v1-1.jpg",
    category: "Crop Cultivation",
    date: "6 Jan - 2025",
    title: "How to Choose the Best Farm Fresh Produce",
    excerpt: "Eating farm-fresh produce ensures you get best flavor, nutrition, and quality...",
    readTime: "4 Mins Read ",
  },
  {
    slug: "2",
    image: "/assets/images/blog/blog-v1-2.jpg",
    category: "Tips & Tricks",
    date: "2 Jan - 2025",
    title: "Understanding Organic Labels on Farm Products",
    excerpt: "When shopping for farm-fresh produce, you may come across various organic...",
    readTime: "5 Mins Read ",
  },
  {
    slug: "3",
    image: "/assets/images/blog/blog-v1-3.jpg",
    category: "farm fresh",
    date: "28 dec - 2024",
    title: "5 Easy Farm-Fresh Recipes to Try Today",
    excerpt: "Eating fresh, farm-grown produce is not only healthy but also delicious...",
    readTime: "2 Mins Read ",
  },
];


export default function Blog_Section() {
  return (
    <>
        <section className="blog-style1">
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
                        <p>Delivering sustainable, high-quality farming solutions with <br />innovation and care.</p>
                    </div>
                </div>
                <div className="row">
                    {blogPosts.map((post, i) => (
                    <div className="col-xl-4 col-lg-6 col-md-6" key={post.slug}>
                        <div className="single-blog-style1">
                            <div className="single-blog-style1__img">
                                <Image src={post.image as string} alt="Image" width={370} height={320} priority />
                                <div className="single-blog-style1__img-overlay-icon">
                                    <Link href={`/blog-1/${post.slug}`}><i className="icon-resize"></i></Link>
                                </div>
                                <div className="single-blog-style1__img-category">
                                    <h6>{post.category}</h6>
                                </div>
                            </div>
                            <div className="single-blog-style1__content">
                                <ul className="single-blog-style1__content-meta">
                                    <li>
                                        <i className="icon-following"></i>
                                        <p>E.Fransis</p>
                                    </li>
                                    <li>
                                        <i className="fa fa-solid fa-calendar-day"></i>
                                        <p>{post.date}</p>
                                    </li>
                                </ul>
                                <div className="single-blog-style1__content-title">
                                    <h3>
                                        <Link href={`/blog-1/${post.slug}`}>{post.title}</Link>
                                    </h3>
                                </div>
                                <div className="single-blog-style1__content-text">
                                    <p>
                                        {post.excerpt}
                                    </p>
                                </div>
                                <div className="single-blog-style1__content-btn">
                                    <Link href={`/blog-1/${post.slug}`}>
                                        <i className="fa fa-regular fa-clock"></i>
                                        {post.readTime}
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    ))}
                </div>
            </div>
        </section>
    </>
  )
}