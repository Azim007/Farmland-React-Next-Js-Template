
import Layout from "@/components/layout/Layout";
import Image from "next/image";
import Link from "next/link";

export default function BlogPage_Four() {

const blogPosts = [
  {
    slug: "1",
    image: "/assets/images/blog/blog-page-v4-1.jpg",
    category: "Crop Cultivation",
    date: "6 Jan - 2025",
    title: "Growing Prosperity with Modern Farming Techniques",
    excerpt: "Growing naturally, harvested with care. Our farm is committed to sustainable and eco-friendly farming techniques that preserve soil health, support biodiversity, and produce fresh, flavorful crops. With every bite, you enjoy the taste of nature while contributing to a greener, healthier future for all.",
  },
  {
    slug: "2",
    image: "/assets/images/blog/blog-page-v4-2.jpg",
    category: "Tips & Tricks",
    date: "2 Jan - 2025",
    title: "Advanced Technology aloum Boosting Agricultural Productivity",
    excerpt: "We cultivate our land with deep respect for nature, using innovative, organic farming practices that enhance soil fertility and ensure nutrient-rich crops. Choosing our farm means supporting a commitment to quality, sustainability, and a better tomorrow for our communities.",
  },
  {
    slug: "3",
    image: "/assets/images/blog/blog-page-v4-3.jpg",
    category: "farm fresh",
    date: "28 dec - 2024",
    title: "A Fast and Hassle-Free Recharge to Keep You Connected",
    excerpt: "A farm built on passion and purpose. With generations of knowledge and a dedication to the environment, we grow fresh, natural produce using eco-friendly techniques. Every harvest reflects our commitment to providing healthy food  while protecting the land for future generations.",
  },
  {
    slug: "4",
    image: "/assets/images/blog/blog-page-v4-4.jpg",
    category: "Technology",
    date: "28 dec - 2024",
    title: "Providing Expert Animal Care for a Happier, Healthier Life",
    excerpt: "Harvesting nature's best, preserving its beauty. Our farm thrives on a balance  between traditional farming values and modern sustainability practices. We grow with care, ensuring that every crop is full of natural flavor while minimizing our impact on the environment and supporting local communities.",
  },
  {
    slug: "5",
    image: "/assets/images/blog/blog-page-v4-5.jpg",
    category: "Success Stories",
    date: "2 Jan - 2025",
    title: "Healthy, Chemical-Free Food Grown with Nature's Touch",
    excerpt: "Where sustainability meets quality. Our farm is more than just a place—it’s a promise to the earth and our customers. Through innovative farming methods, we ensure every harvest is fresh, nutritious, and grown with respect for the land and the people who depend on it.",
  },
  {
    slug: "6",
    image: "/assets/images/blog/blog-page-v4-6.jpg",
    category: "Livestock Farm",
    date: "06 Jan - 2025",
    title: "Sustainable Livestock Farming for a Better Future",
    excerpt: "Sowing sustainability, reaping quality. Our farm is built on eco-conscious practices that prioritize soil health, clean water, and responsible cultivation. With every harvest, we ensure that our produce is fresh, nutritious, and grown with care for both people and the planet.",
  },
];

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="List View" breadcrumbTitleTwo="List View">
                
                <section className="blog-page-style4">
                    <div className="container">
                        <div className="row">
                            <div className="col-xl-8 col-lg-7">
                                {blogPosts.map((post, i) => (
                                <div className="single-blog-page-style4" key={post.slug}>
                                    <div className="blog-page-style4__img">
                                        <Image src={post.image as string} alt="Image" width={770} height={500} priority />
                                        <div className="blog-page-style4__img-overlay-icon">
                                            <Link href={`/blog-4/${post.slug}`}><i className="icon-resize"></i></Link>
                                        </div>
                                        <div className="blog-page-style4__img-category">
                                            <h6>{post.category}</h6>
                                        </div>
                                    </div>
                                    <div className="blog-page-style4__content">
                                        <ul className="blog-page-style4__content-meta">
                                            <li>
                                                <i className="icon-following"></i>
                                                <p>j.beckham</p>
                                            </li>
                                            <li>
                                                <i className="fa fa-solid fa-calendar-day"></i>
                                                <p>{post.date}</p>
                                            </li>
                                        </ul>
                                        <div className="blog-page-style4__content-title">
                                            <h2>
                                                <Link href={`/blog-4/${post.slug}`}>{post.title}</Link>
                                            </h2>
                                        </div>
                                        <div className="blog-page-style4__content-text">
                                            <p>{post.excerpt}</p>
                                        </div>
                                    </div>
                                </div>
                                ))}

                                <div className="blog-page-style4__btn">
                                    <Link className="btn-one" href="#">
                                        <i className="icon-arrow"></i>
                                        <span className="txt">View more..</span>
                                    </Link>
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
                            <div className="col-xl-4 col-lg-4">

                                <div className="blog-page-style2__sidebar blog-page-style2__sidebar--instyle2">

                                    <div className="blog-page-style2__sidebar-single blog-page-style2__sidebar-search">
                                        <div className="blog-page-style2__sidebar-single-title">
                                            <i className="icon-hat"></i>
                                            <h3>Search</h3>
                                        </div>
                                        <form className="search-form" action="#">
                                            <input placeholder="Search..." type="text" />
                                            <button type="submit">
                                                <i className="icon-search"></i>
                                            </button>
                                        </form>
                                    </div>

                                    <div className="blog-page-style2__sidebar-single blog-page-style2__sidebar-categories">
                                        <div className="blog-page-style2__sidebar-single-title">
                                            <i className="icon-hat"></i>
                                            <h3>Post Categories</h3>
                                        </div>
                                        <ul className="blog-page-sidebar__categories-list clearfix">
                                        {[
                                        "Crop Cultivation",
                                        "Tips & Tricks",
                                        "Technology",
                                        "Success Stories",
                                        "Livestock Farm",
                                        "Animal care",
                                        "Natural & Organic",
                                        ].map((cat) => (
                                        <li key={cat}>
                                            <a href="#">
                                            {cat}
                                            </a>
                                            <span>(04)</span>
                                        </li>
                                        ))}
                                    </ul>
                                    </div>

                                    <div
                                        className="sidebar-style1__single blog-page-style2__sidebar-single sidebar-style1__recent-posts">
                                        <div className="title-box">
                                            <div className="icon">
                                                <span className="icon-hat"></span>
                                            </div>
                                            <h3>Recent Posts</h3>
                                        </div>
                                        <ul className="sidebar-style1__recent-posts-list">
                                        {blogPosts.map((post, i) => (
                                            <li key={post.slug}>
                                                <div className="img-box">
                                                    <Image src={post.image as string} alt="Image" width={75} height={75} priority />
                                                    <div className="overlay-content">
                                                        <Link href={`/blog-3/${post.slug}`}><i className="fa fa-link" aria-hidden="true"></i></Link>
                                                    </div>
                                                </div>
                                                <div className="text-box">
                                                    <p><span className="fa fa-solid fa-calendar-day"></span> {post.date}</p>
                                                    <h4><Link href={`/blog-3/${post.slug}`}>{post.title}</Link></h4>
                                                </div>
                                            </li>
                                        ))}
                                        </ul>
                                    </div>

                                    <div className="sidebar-style1__single sidebar-style1__contact-info">
                                        <div className="sidebar-style1__contact-info-bg"
                                            style={{ backgroundImage: "url(/assets/images/sidebar/sidebar-contact-info-bg.jpg)" }}>
                                        </div>
                                        <div className="sidebar-style1__contact-info-inner">
                                            <div className="sidebar-style1__contact-info-icon">
                                                <span className="icon-incoming-call"></span>
                                            </div>
                                            <div className="sidebar-style1__contact-info-text">
                                                <p className="font"><Link href="tel:80045678901">+4800 45 678 900</Link></p>
                                                <p><Link href="mailto:yourmail@email.com">support@example.com</Link></p>
                                            </div>
                                            <div className="sidebar-style1__contact-info-btn">
                                                <Link className="btn-one" href="#">
                                                    <i className="icon-arrow"></i>
                                                    <span className="txt">Contact Us</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="blog-page-style2__sidebar-single blog-page-style2__sidebar-tag">
                                        <div className="blog-page-style2__sidebar-single-title">
                                            <i className="icon-hat"></i>
                                            <h3>Tags</h3>
                                        </div>
                                        <ul className="blog-page-sidebar__tag clearfix">
                                        {[
                                            "Aggrotech",
                                            "Sustainability",
                                            "Organic",
                                            "Crop",
                                            "Grain",
                                            "Agro",
                                            "Cultivation",
                                        ].map((tag) => (
                                            <li key={tag}>
                                            <a href="#">{tag}</a>
                                            </li>
                                        ))}
                                        </ul>
                                    </div>

                                </div>
                            </div>
                        </div>

                    </div>
                </section>
                
            </Layout>
        </div>
    )
}
