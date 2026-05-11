
import Layout from "@/components/layout/Layout";
import Image from "next/image";
import Link from "next/link";

export default function Team_Page() {

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Our Teams" breadcrumbTitleTwo="Team Members">

                <section className="team-page">
                    <div className="container">
                        <div className="team-page__top">
                            <div className="sec-title withtext text-center sec-title-animation animation-style2">
                                <div className="sub-title">
                                    <div className="icon">
                                        <i className="icon-hat"></i>
                                    </div>
                                    <h4>Team Members</h4>
                                </div>
                                <h2 className="title-animation">People Work With Heart <br />Live In Harmony With Nature</h2>
                                <div className="text">
                                    <p>Passionate individuals who dedicate themselves to their work while embracing the beauty
                                        of nature.</p>
                                </div>
                            </div>
                            <div className="team-page__top-icon">
                                <Image src="/assets/images/icon/sec-title-two-icon.png" alt="Icon" width={81} height={15} priority />
                            </div>
                        </div>
                        <div className="row">


                            <div className="col-xl-4 col-lg-4 col-md-6">
                                <div className="single-team-page">
                                    <div className="single-team-page__img">
                                        <div className="single-team-page__img-inner">
                                            <Image src="/assets/images/team/team-page-1__img1.jpg" alt="Image" width={410} height={350} priority />
                                        </div>
                                        <div className="single-team-page__img-content">
                                            <h3><Link href="#">Henry Cultiva</Link></h3>
                                            <p>Agricultural Specialist</p>
                                        </div>
                                    </div>
                                    <div className="single-team-page__content">
                                        <div className="single-team-page__content-text">
                                            <p>Experienced in crop cultivation and soil management for sustainable farming
                                                practices.</p>
                                        </div>
                                        <div className="single-team-page__content-social">
                                            <ul>
                                                <li>
                                                    <Link href="https://www.instagram.com/">
                                                        <i className="icon-instagram-logo"></i>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="https://www.facebook.com/">
                                                        <i className="icon-facebook"></i>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link
                                                        href="https://play.google.com/store/apps/details?id=com.goodwy.dialer&hl=en">
                                                        <i className="icon-incoming-call"></i>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="https://www.youtube.com/">
                                                        <i className="icon-youtube"></i>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="https://x.com/?lang=en">
                                                        <i className="icon-twitter"></i>
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="col-xl-4 col-lg-4 col-md-6">
                                <div className="single-team-page">
                                    <div className="single-team-page__img">
                                        <div className="single-team-page__img-inner">
                                            <Image src="/assets/images/team/team-page-1__img2.jpg" alt="Image" width={410} height={350} priority />
                                        </div>
                                        <div className="single-team-page__img-content">
                                            <h3><Link href="#">William Green</Link></h3>
                                            <p>Senior Farmer</p>
                                        </div>
                                    </div>
                                    <div className="single-team-page__content">
                                        <div className="single-team-page__content-text">
                                            <p>Expert in modern agricultural techniques, ensuring efficient and eco farming
                                                solutions.</p>
                                        </div>
                                        <div className="single-team-page__content-social">
                                            <ul>
                                                <li>
                                                    <Link href="https://www.instagram.com/">
                                                        <i className="icon-instagram-logo"></i>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="https://www.facebook.com/">
                                                        <i className="icon-facebook"></i>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link
                                                        href="https://play.google.com/store/apps/details?id=com.goodwy.dialer&hl=en">
                                                        <i className="icon-incoming-call"></i>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="https://www.youtube.com/">
                                                        <i className="icon-youtube"></i>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="https://x.com/?lang=en">
                                                        <i className="icon-twitter"></i>
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="col-xl-4 col-lg-4 col-md-6">
                                <div className="single-team-page">
                                    <div className="single-team-page__img">
                                        <div className="single-team-page__img-inner">
                                            <Image src="/assets/images/team/team-page-1__img3.jpg" alt="Image" width={410} height={350} priority />
                                        </div>
                                        <div className="single-team-page__img-content">
                                            <h3><Link href="#">Robert Fields</Link></h3>
                                            <p>Livestock Farmer</p>
                                        </div>
                                    </div>
                                    <div className="single-team-page__content">
                                        <div className="single-team-page__content-text">
                                            <p>Specialist in animal husbandry, ensuring quality dairy and meat production.</p>
                                        </div>
                                        <div className="single-team-page__content-social">
                                            <ul>
                                                <li>
                                                    <Link href="https://www.instagram.com/">
                                                        <i className="icon-instagram-logo"></i>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="https://www.facebook.com/">
                                                        <i className="icon-facebook"></i>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link
                                                        href="https://play.google.com/store/apps/details?id=com.goodwy.dialer&hl=en">
                                                        <i className="icon-incoming-call"></i>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="https://www.youtube.com/">
                                                        <i className="icon-youtube"></i>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="https://x.com/?lang=en">
                                                        <i className="icon-twitter"></i>
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="col-xl-4 col-lg-4 col-md-6">
                                <div className="single-team-page">
                                    <div className="single-team-page__img">
                                        <div className="single-team-page__img-inner">
                                            <Image src="/assets/images/team/team-page-1__img4.jpg" alt="Image" width={410} height={350} priority />
                                        </div>
                                        <div className="single-team-page__img-content">
                                            <h3><Link href="#">Emma Walker</Link></h3>
                                            <p>Organic Farming Specialist</p>
                                        </div>
                                    </div>
                                    <div className="single-team-page__content">
                                        <div className="single-team-page__content-text">
                                            <p>Passionate about eco-friendly farming, growing chemical-free and nutritious
                                                crops.</p>
                                        </div>
                                        <div className="single-team-page__content-social">
                                            <ul>
                                                <li>
                                                    <Link href="https://www.instagram.com/">
                                                        <i className="icon-instagram-logo"></i>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="https://www.facebook.com/">
                                                        <i className="icon-facebook"></i>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link
                                                        href="https://play.google.com/store/apps/details?id=com.goodwy.dialer&hl=en">
                                                        <i className="icon-incoming-call"></i>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="https://www.youtube.com/">
                                                        <i className="icon-youtube"></i>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="https://x.com/?lang=en">
                                                        <i className="icon-twitter"></i>
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="col-xl-4 col-lg-4 col-md-6">
                                <div className="single-team-page">
                                    <div className="single-team-page__img">
                                        <div className="single-team-page__img-inner">
                                            <Image src="/assets/images/team/team-page-1__img5.jpg" alt="Image" width={410} height={350} priority />
                                        </div>
                                        <div className="single-team-page__img-content">
                                            <h3><Link href="#">Daniel Reed</Link></h3>
                                            <p>Agro-Tech Innovator</p>
                                        </div>
                                    </div>
                                    <div className="single-team-page__content">
                                        <div className="single-team-page__content-text">
                                            <p>
                                                Integrates technology into farming, enhancing productivity and sustainability.
                                            </p>
                                        </div>
                                        <div className="single-team-page__content-social">
                                            <ul>
                                                <li>
                                                    <Link href="https://www.instagram.com/">
                                                        <i className="icon-instagram-logo"></i>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="https://www.facebook.com/">
                                                        <i className="icon-facebook"></i>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link
                                                        href="https://play.google.com/store/apps/details?id=com.goodwy.dialer&hl=en">
                                                        <i className="icon-incoming-call"></i>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="https://www.youtube.com/">
                                                        <i className="icon-youtube"></i>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="https://x.com/?lang=en">
                                                        <i className="icon-twitter"></i>
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="col-xl-4 col-lg-4 col-md-6">
                                <div className="single-team-page">
                                    <div className="single-team-page__img">
                                        <div className="single-team-page__img-inner">
                                            <Image src="/assets/images/team/team-page-1__img6.jpg" alt="Image" width={410} height={350} priority />
                                        </div>
                                        <div className="single-team-page__img-content">
                                            <h3><Link href="#">Sophia Bennett</Link></h3>
                                            <p>Agricultural Specialist</p>
                                        </div>
                                    </div>
                                    <div className="single-team-page__content">
                                        <div className="single-team-page__content-text">
                                            <p>Advocates eco-friendly farming methods to improve soil health and crop yield.</p>
                                        </div>
                                        <div className="single-team-page__content-social">
                                            <ul>
                                                <li>
                                                    <Link href="https://www.instagram.com/">
                                                        <i className="icon-instagram-logo"></i>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="https://www.facebook.com/">
                                                        <i className="icon-facebook"></i>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link
                                                        href="https://play.google.com/store/apps/details?id=com.goodwy.dialer&hl=en">
                                                        <i className="icon-incoming-call"></i>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="https://www.youtube.com/">
                                                        <i className="icon-youtube"></i>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="https://x.com/?lang=en">
                                                        <i className="icon-twitter"></i>
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                <section className="smiling-fields">
                    <div className="section-top-shape" style={{ backgroundImage: "url(/assets/images/shapes/section-top-shape.png)" }}>
                    </div>
                    <div className="smiling-fields__bg"
                        style={{ backgroundImage: "url(/assets/images/backgrounds/smiling-fields__bg.jpg)" }}>
                    </div>
                    <div className="container">
                        <div className="smiling-fields__content">
                            <div className="sec-title-two sec-title-animation animation-style2">
                                <div className="sub-title">
                                    <div className="icon">
                                        <Image src="/assets/images/icon/sec-title-two-icon2.png" alt="Icon" width={81} height={15} priority />
                                    </div>
                                    <h4>Smiling Fields</h4>
                                </div>
                                <h2 className="title-animation">We Passionately Care About Farmers.</h2>
                            </div>
                            <div className="smiling-fields__content-text">
                                <p>Dedicated to supporting farmers with love and commitment.</p>
                            </div>
                            <div className="smiling-fields__content-btn">
                                <Link className="btn-one" href="#">
                                    <i className="icon-arrow"></i>
                                    <span className="txt">Read More</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

            </Layout>
        </div>
    )
}
