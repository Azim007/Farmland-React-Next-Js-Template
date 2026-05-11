
import Layout from "@/components/layout/Layout";
import Link from "next/link";
import Image from "next/image";

export default function Error_Page() {

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1}>

                <section className="error-page">
                    <div className="error-page__bg" style={{ backgroundImage: "url(/assets/images/backgrounds/error-page-bg.jpg)" }}>
                    </div>
                    <div className="container">
                        <div className="error-page__inner-content">
                            <div className="error-page__inner-content-top">
                                <div className="error-page__img">
                                    <Image src="/assets/images/resources/error-page-img-1.png" alt="Image" width={527} height={209} priority />
                                </div>
                                <h2 className="error-page__title">Oopsie! Something's Missing...</h2>
                                <p className="error-page__text">The page you are looking for doesn't exist. It may have been moved
                                    or
                                    removed altogether. Please try searching for some other <br /> page, or return to the
                                    website's
                                    homepage to find what you're looking for.</p>
                            </div>
                            <div className="error-page__menu-and-button">
                                <div className="breadcrumb-menu">
                                    <ul className="clearfix">
                                        <li><Link href="/">Home</Link></li>
                                        <li><span className="icon-arrow"></span></li>
                                        <li><Link href="/about">About</Link></li>
                                        <li><span className="icon-arrow"></span></li>
                                        <li className="active">404</li>
                                    </ul>
                                </div>
                                <div className="error-page__button">
                                    <Link className="btn-one" href="/">
                                        <i className="icon-arrow"></i>
                                        <span className="txt">Back To Homepage</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

            </Layout>
        </div>
    )
}
