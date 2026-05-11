
import Layout from "@/components/layout/Layout";
import ContactForm from "@/components/elements/ContactForm";
import Image from "next/image";
import Link from "next/link";

export default function Account_Page() {

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Contact" breadcrumbTitleTwo="Contact">

                <section className="location-info">
                    <div className="container">

                        <div className="sec-title withtext text-center sec-title-animation animation-style2">
                            <div className="sub-title">
                                <div className="icon">
                                    <i className="icon-hat"></i>
                                </div>
                                <h4>Contact Info</h4>
                            </div>
                            <h2 className="title-animation">Get In Touch</h2>
                            <div className="text">
                                <p>At Farmland Group, we prioritize excellent customer service, ensuring that your inquiries are
                                    met with prompt <br /> and professional support. Whether you need guidance on our products.
                                </p>
                            </div>
                        </div>

                        <div className="row">
                            
                            <div className="col-xl-4 col-lg-4">
                                <div className="location-info__single">
                                    <div className="location-info__single-img">
                                        <Image src="/assets/images/resources/location-info-img1.jpg" alt="Image" width={365} height={255} priority />
                                    </div>

                                    <div className="location-info__single-content">
                                        <div className="location-info__single-content-title">
                                            <h3>London Farm</h3>
                                        </div>
                                        <div className="location-info__single-content-text">
                                            <p>7256 Oakwood Lane IL 62704</p>
                                            <p><Link href="tel:80045678901">+4800 45 678 900</Link></p>
                                        </div>
                                        <div className="location-info__single-content-btn">
                                            <Link href="#">Find On Map <span className="icon-arrow"></span></Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            

                            <div className="col-xl-4 col-lg-4">
                                <div className="location-info__single">
                                    <div className="location-info__single-img">
                                        <Image src="/assets/images/resources/location-info-img2.jpg" alt="Image" width={365} height={255} priority />
                                    </div>

                                    <div className="location-info__single-content">
                                        <div className="location-info__single-content-title">
                                            <h3>New York Farm </h3>
                                        </div>
                                        <div className="location-info__single-content-text">
                                            <p>1432 Maple Drive, TX 73301</p>
                                            <p><Link href="tel:80045678901">+4800 45 678 900</Link></p>
                                        </div>
                                        <div className="location-info__single-content-btn">
                                            <Link href="#">Find On Map <span className="icon-arrow"></span></Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            

                            <div className="col-xl-4 col-lg-4">
                                <div className="location-info__single">
                                    <div className="location-info__single-img">
                                        <Image src="/assets/images/resources/location-info-img3.jpg" alt="Image" width={365} height={255} priority />
                                    </div>

                                    <div className="location-info__single-content">
                                        <div className="location-info__single-content-title">
                                            <h3>Los Angels Farm</h3>
                                        </div>
                                        <div className="location-info__single-content-text">
                                            <p>8814 Bayberry Ave, TN 37659</p>
                                            <p><Link href="tel:80045678901">+4800 45 678 900</Link></p>
                                        </div>
                                        <div className="location-info__single-content-btn">
                                            <Link href="#">Find On Map <span className="icon-arrow"></span></Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                
                <section className="smiling-fields">
                    <div className="section-top-shape"style={{ backgroundImage: "url(/assets/images/shapes/section-top-shape.png)" }}>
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
                

                <section className="main-contact-form">
                    <div className="container">
                        <div className="main-contact-form__inner">
                            <div className="main-contact-form__shape-bg"
                                style={{ backgroundImage: "url(/assets/images/shapes/main-contact-form-bg.jpg)" }}></div>
                            <div className="sec-title sec-title-animation animation-style2">
                                <div className="sub-title">
                                    <div className="icon">
                                        <i className="icon-hat"></i>
                                    </div>
                                    <h4>Contact Info</h4>
                                </div>
                                <h2 className="title-animation">Get In Touch</h2>
                            </div>
                            <div className="row">
                                
                                <div className="contact-form">
                                    <ContactForm/>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                

                <section className="map-style1">
                    <div className="map-style1__content text-center">
                        <div className="title">
                            <h3>Berlin</h3>
                            <p>26 Maggie St, Little South <br />Slope, Berlin 10825. </p>
                        </div>
                        <div className="btn-box">
                            <Link href="/contact">
                                <i className="icon-thin-arrow"></i>
                                View on Map
                            </Link>
                        </div>
                        <div className="phone-box">
                            <div className="icon">
                                <i className="icon-phone"></i>
                            </div>
                            <div className="number">
                                <h3><Link href="tel:66120003456">+66 12 000 3456</Link></h3>
                            </div>
                        </div>
                    </div>
                    <div className="google-map">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4562.753041141002!2d-118.80123790098536!3d34.152323469614075!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80e82469c2162619%3A0xba03efb7998eef6d!2sCostco+Wholesale!5e0!3m2!1sbn!2sbd!4v1562518641290!5m2!1sbn!2sbd"
                            className="contact-page__map-box"></iframe>
                    </div>
                </section>

            </Layout>
        </div>
    )
}
