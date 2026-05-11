
import Layout from "@/components/layout/Layout";
import Image from "next/image";
import Link from "next/link";

export default function BlogPage_One() {

  const blogPosts = [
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
  {
    slug: "4",
    image: "/assets/images/blog/blog-v1-4.jpg",
    category: "Technology",
    date: "28 dec - 2024",
    title: "Advanced Technology Boosting Agricultural Productivity",
    excerpt: "Enhancing Efficiency, Sustainability, and Growth in Modern Farming...",
    readTime: "2 Mins Read ",
  },
  {
    slug: "5",
    image: "/assets/images/blog/blog-v1-5.jpg",
    category: "Success Stories",
    date: "2 Jan - 2025",
    title: "Growing Prosperity with Modern Farming Techniques",
    excerpt: "Empowering Farmers with Efficiency, and Sustainable Practices...",
    readTime: "2 Mins Read ",
  },
  {
    slug: "6",
    image: "/assets/images/blog/blog-v1-6.jpg",
    category: "Livestock Farm",
    date: "06 Jan - 2025",
    title: "Sustainable Livestock Farming for a Better Future",
    excerpt: "Caring for Animals, Enhancing Productivity, and Ensuring Sustainability...",
    readTime: "3 Mins Read ",
  },
  {
    slug: "7",
    image: "/assets/images/blog/blog-v1-7.jpg",
    category: "Sustainable",
    date: "28 Dec - 2024",
    title: "Fast and Hassle-Free Recharge to Keep You Connected",
    excerpt: "Experience Fast, Secure, and Hassle-Free Mobile Recharge Anytime...",
    readTime: "4 Mins Read ",
  },
  {
    slug: "8",
    image: "/assets/images/blog/blog-v1-8.jpg",
    category: "Natural & Organic",
    date: "6 Jan - 2025",
    title: "Healthy, Chemical-Free Food Grown with Nature's Touch",
    excerpt: "Grown with Care and Respect for Nature, Free from Harmful Chemicals...",
    readTime: "5 Mins Read ",
  },
  {
    slug: "9",
    image: "/assets/images/blog/blog-v1-9.jpg",
    category: "Animal care",
    date: "02 Jan - 2025",
    title: "Providing Expert Animal Care for a Happier, Healthier Life",
    excerpt: "Providing Comfort, Safety, and Expert Wellness for All Animals in Our Care...",
    readTime: "3 Mins Read ",
  },
];

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Blog V-1" breadcrumbTitleTwo="Blog V-1">
                
                <section className="blog-style1 blog-style1--instyle2">
                    <div className="container">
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

                        <ul className="styled-pagination styled-pagination--style2 clearfix">
                            <li className="arrow prev">
                                <Link href="#"><span className="icon-arrow left"></span></Link>
                            </li>
                            <li className="active"><a href="#">01</a></li>
                            <li><Link href="#">02</Link></li>
                            <li><Link href="#">03</Link></li>
                            <li className="arrow next">
                                <Link href="#"><span className="icon-arrow right"></span></Link>
                            </li>
                        </ul>

                    </div>
                </section>
                
            </Layout>
        </div>
    )
}
