
import Layout from "@/components/layout/Layout";
import Link from "next/link";
import Image from "next/image";

export default function BlogSingle_Page() {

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
];

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Blog Single" breadcrumbTitleTwo="Blog Single">

                <section className="blog-details-page">
                    <div className="container">
                        <div className="row">
                            <div className="col-xl-8 col-lg-8">
                                <div className="blog-details-page-content">

                                    <div className="blog-details-page-top">
                                        <div className="content-box">
                                            <div className="content-box-top">
                                                <div className="content-box-top-inner">
                                                    <div className="date">
                                                        <h3>21</h3>
                                                        <p>Oct, 2025</p>
                                                    </div>
                                                    <div className="author">
                                                        <div className="img">
                                                            <Image src="/assets/images/blog/blog-author-1.jpg" alt="Image" width={45} height={45} priority />
                                                        </div>
                                                        <div className="title">
                                                            <h4>Kevin Langer</h4>
                                                            <p>Follow</p>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="comment-icon">
                                                    <div className="icon">
                                                        <i className="fa fa-regular fa-comment-dots"></i>
                                                    </div>
                                                    <p>48</p>
                                                </div>
                                            </div>
                                            <div className="content-box-title">
                                                <h2>
                                                    <Link href="/blog-details">Growing Prosperity with Modern Farming Techniques</Link>
                                                </h2>
                                            </div>
                                        </div>
                                        <div className="img-box">
                                            <Image src="/assets/images/blog/blog-details__img1.jpg" alt="Image" width={770} height={500} priority />
                                            <div className="category">
                                                <h6>Success Stories</h6>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="blog-details-text1">
                                        <p>
                                            Farmland and dislike men who are so that beguiled and demoralized welcomed every
                                            pain avoided frequently occur that pleasures indignations and dislike men who ar
                                            beguiled the charms of pleasure of the moment, so blinded by desire, that they
                                            cannot foresee the pain trouble that are bound to ensue equal blame belongs to those
                                            who fail in their duty through our weakness of same as saying through shrinking our
                                            being able to do.
                                        </p>
                                        <p>
                                            Foresee the pain trouble that are bound to ensue equal blame belongs to those who
                                            fail in their duties which is the same as saying through shrinking annoying
                                            consequences.
                                        </p>
                                        <p>
                                            Our being able to do what we like best, every pleasure is to be welcomed and every
                                            pain avoided butin certain that matters to this principle circumstances and owing to
                                            the claims.foresee the pain troublethat are bound to ensue equal blame belongs to
                                            those who fail in their duty through weakness of will,which is the same as saying
                                            through shrinking .
                                        </p>
                                    </div>

                                    <div className="blog-details-quote">
                                        <div className="blog-details-quote__icon">
                                            <i className="icon-right"></i>
                                        </div>
                                        <div className="blog-details-quote__title">
                                            <h3>It is used for growing food crops like wheat, rice, corn, or vegetables.</h3>
                                        </div>
                                        <div className="blog-details-quote__text">
                                            <h6>Silver Scott,</h6>
                                            <Link href="#">@farmland/facebook.com</Link>
                                        </div>
                                    </div>

                                    <div className="blog-details-text2">
                                        <p>
                                            No one rejects, dislikes, or avoids pleasure itself, because it is pleasure, but
                                            because those who do notknow how to pursue pleasure rationally encounter
                                            consequences that are extremely pain- ful. Nor again is there anyone who loves or
                                            pursues or desires to obtain pain of itself, because it pain, but because
                                            occasionally circumstances.
                                        </p>
                                    </div>

                                    <div className="rising-demand-for-speed-efficiency">
                                        <div className="title">
                                            <h2>Rising Demand for Speed & Efficiency</h2>
                                        </div>
                                        <div className="text">
                                            <p>Trouble that are bound to ensure equal blame belongs to those who fail their
                                                dutythrough weaknesswhich is all the same as saying through shrinkings our being
                                                able do what we like best every pleasure welcomed and every pain avoided.</p>
                                        </div>
                                        <div className="rising-demand-for-speed-efficiency-single">
                                            <div className="inner">
                                                <div className="dot"></div>
                                                <h3>Ten Reasons Why You Should Invest In Farming</h3>
                                            </div>
                                            <ul className="rising-demand-for-speed-efficiency-list">
                                                <li>
                                                    <i className="icon-arrow"></i>
                                                    <p>Pleasure that has no annoying consequences.</p>
                                                </li>
                                                <li>
                                                    <i className="icon-arrow"></i>
                                                    <p>The wise man therefore always holds in these matters to this principle of
                                                        selection.</p>
                                                </li>
                                                <li>
                                                    <i className="icon-arrow"></i>
                                                    <p>Rejects pleasures to secure other greater pleasures, or else he endures.
                                                    </p>
                                                </li>
                                                <li>
                                                    <i className="icon-arrow"></i>
                                                    <p>Physical exercise, except to obtain some advantage.</p>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="rising-demand-for-speed-efficiency-single">
                                            <div className="inner">
                                                <div className="dot"></div>
                                                <h3>Ten Moments To Remember From Agriculture.</h3>
                                            </div>
                                            <ul className="rising-demand-for-speed-efficiency-list">
                                                <li>
                                                    <i className="icon-arrow"></i>
                                                    <p>Obligations of business it will frequently occur that pleasures.</p>
                                                </li>
                                                <li>
                                                    <i className="icon-arrow"></i>
                                                    <p>Have to be repudiated and annoyances accepted.</p>
                                                </li>
                                                <li>
                                                    <i className="icon-arrow"></i>
                                                    <p>Ever undertakes laborious physical exercise, except to obtain advantage.
                                                    </p>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>

                                    <div className="future-global-farmland">
                                        <div className="title">
                                            <h2>Future in Global farmland</h2>
                                        </div>
                                        <div className="text">
                                            <p>Blame belongs to those who fail their dutythrough weaknesswhich is all,</p>
                                        </div>
                                        <ul className="future-global-farmland-list">
                                            <li>
                                                <div className="icon">
                                                    <span className="icon-farmer-1"><span className="path1"></span><span
                                                            className="path2"></span></span>
                                                </div>
                                                <div className="text1">
                                                    <p>
                                                        <span>Faster Cultivation:</span> No one rejects, dislikes, or avoids
                                                        pleasure itself because it pleasure but because those who do not know
                                                        how to pursue occur.
                                                    </p>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="icon">
                                                    <span className="icon-farmer-1"><span className="path1"></span><span
                                                            className="path2"></span></span>
                                                </div>
                                                <div className="text1">
                                                    <p>
                                                        <span>Sustainable Solutions:</span> Avoids pleasure itself because it
                                                        pleasure because those who do not know how to pursue occur.
                                                    </p>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="icon">
                                                    <span className="icon-farmer-1"><span className="path1"></span><span
                                                            className="path2"></span></span>
                                                </div>
                                                <div className="text1">
                                                    <p>
                                                        <span>Global Reach:</span> Repudiated and annoyances accepted. The wise
                                                        man therefore always holds in these matters to this principle of
                                                        selection.
                                                    </p>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>

                                    <div className="blog-details-tag11">
                                        <div className="title">
                                            <h4>Post Tags</h4>
                                        </div>
                                        <ul className="clearfix">
                                            <li><Link href="#">Aggrotech</Link></li>
                                            <li><Link href="#">Organic</Link></li>
                                            <li><Link href="#">Cultivation</Link></li>
                                        </ul>
                                    </div>

                                    <div className="blog-details-author">
                                        <div className="blog-details-author-inner">
                                            <div className="img-box">
                                                <Image src="/assets/images/blog/author-1.jpg" alt="Image" width={120} height={120} priority />
                                            </div>
                                            <div className="content-box">
                                                <div className="top">
                                                    <h4>Post By</h4>
                                                    <h3>Karter Milton</h3>
                                                </div>
                                                <div className="text">
                                                    <p>Every undertakes laborious physical exercise, except to obtain some
                                                        advantage from itany right to find fault.</p>
                                                </div>
                                                <div className="btn-box">
                                                    <Link href="#">
                                                        Read All Post
                                                        <i className="icon-arrow"></i>
                                                    </Link>
                                                </div>
                                                <div className="social-links">
                                                    <ul>
                                                        <li>
                                                            <Link href="#">
                                                                <span className="icon-facebook"></span>
                                                            </Link>
                                                        </li>
                                                        <li>
                                                            <Link href="#">
                                                                <span className="icon-twitter"></span>
                                                            </Link>
                                                        </li>
                                                        <li>
                                                            <Link href="#">
                                                                <span className="icon-instagram-logo"></span>
                                                            </Link>
                                                        </li>
                                                        <li>
                                                            <Link href="https://www.youtube.com/">
                                                                <i className="icon-youtube"></i>
                                                            </Link>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="blog-details-prev-next-option">
                                        <div className="single-box left">
                                            <div className="title-box">
                                                <div className="button-box">
                                                    <Link href="#">
                                                        <span className="icon-arrow"></span>
                                                        Prev Post
                                                    </Link>
                                                </div>
                                                <h3>
                                                    <Link href="#">How Green farmland Can <br />Benefit Your Business</Link>
                                                </h3>
                                            </div>
                                        </div>
                                        <div className="single-box right">
                                            <div className="title-box">
                                                <div className="button-box">
                                                    <Link href="#">
                                                        Next Post
                                                        <span className="icon-arrow"></span>
                                                    </Link>
                                                </div>
                                                <h3>
                                                    <Link href="#">Cultivation Insurance 101: What <br />You Need to Know</Link>
                                                </h3>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="back-to-blog-post-btn">
                                        <Link href="/blog-single">
                                            <i className="icon-wheat"></i>
                                            Back to Blog Post
                                        </Link>
                                    </div>

                                    <div className="comment-box">
                                        <div className="title">
                                            <h2>Comments</h2>
                                        </div>
                                        <ul className="outer-box clearfix">
                                            
                                            <li className="single-comment">
                                                <div className="single-comment-inner">
                                                    <div className="img-box">
                                                        <Image src="/assets/images/blog/comment-1.jpg" alt="Image" width={70} height={70} priority />
                                                    </div>
                                                    <div className="content-box">
                                                        <div className="title">
                                                            <h6><span>Steven Rich,</span> 08 August, 2025 / 10.15 am</h6>
                                                            <p>Gain is there anyone who loves or pursues or desires to obtain
                                                                pain of itself, because occur in which toil and pain can procure
                                                                him some great.</p>
                                                        </div>
                                                        <div className="btn-box">
                                                            <Link href="#">
                                                                <i className="fa-solid fa fa-reply-all"></i>
                                                                Reply
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </div>
                                            </li>
                                            
                                            <li className="single-comment">
                                                <div className="single-comment-inner">
                                                    <div className="img-box">
                                                        <Image src="/assets/images/blog/comment-2.jpg" alt="Image" width={70} height={70} priority />
                                                    </div>
                                                    <div className="content-box">
                                                        <div className="title">
                                                            <h6><span>Liam Benjamin,</span> 05 Nov, 2025 / 10.15 am</h6>
                                                            <p>Ever undertakes laborious physical exercise, except to obtain
                                                                some advantages from it but who has any right to find fault.</p>
                                                        </div>
                                                        <div className="btn-box">
                                                            <Link href="#">
                                                                <i className="fa-solid fa fa-reply-all"></i>
                                                                Reply
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>

                                    <div className="add-comment-box">
                                        <div className="inner-title">
                                            <h3>Leave Your Comments</h3>
                                            <p>Your email address will not be published. Required fields are marked *</p>
                                        </div>
                                        <form id="add-comment-form" action="#">
                                            <div className="row">
                                                <div className="col-xl-12">
                                                    <div className="input-box">
                                                        <textarea name="fcomments" placeholder="Comments"></textarea>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="row">
                                                <div className="col-xl-6 col-lg-6 col-md-6">
                                                    <div className="input-box">
                                                        <input type="text" name="fname" placeholder="Name" required />
                                                    </div>
                                                </div>
                                                <div className="col-xl-6 col-lg-6 col-md-6">
                                                    <div className="input-box">
                                                        <input type="email" name="femail" placeholder="Email"
                                                            required />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="row">
                                                <div className="col-xl-6">
                                                    <div className="checked-box1">
                                                        <input type="checkbox" name="skipper1" id="skipper" defaultChecked />
                                                        <label htmlFor="skipper">
                                                            <span></span>Save my name, email & website in this browser for the
                                                            next time I comment.
                                                        </label>
                                                    </div>
                                                    <div className="btn-box">
                                                        <button className="btn-one" type="submit">
                                                            <i className="icon-arrow"></i>
                                                            <span className="txt">Post Comment</span>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </form>
                                    </div>

                                </div>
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
                                            <Link href="#">
                                            {cat}
                                            </Link>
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
                                                        <Link href={`/blog-1/${post.slug}`}><i className="fa fa-link" aria-hidden="true"></i></Link>
                                                    </div>
                                                </div>
                                                <div className="text-box">
                                                    <p><span className="fa fa-solid fa-calendar-day"></span> {post.date}</p>
                                                    <h4><Link href={`/blog-1/${post.slug}`}>{post.title}</Link></h4>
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
                                            <Link href="#">{tag}</Link>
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
