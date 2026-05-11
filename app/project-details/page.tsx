
import Layout from "@/components/layout/Layout";
import Image from "next/image";
import Link from "next/link";

export default function Project_Details_Page() {

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Project Details" breadcrumbTitleTwo="Project Details">

                <section className="project-details-style1">
                    <div className="container">
                        <div className="row">
                            <div className="col-xl-8 col-lg-7">
                                <div className="project-details-style1__img">
                                    <Image src="/assets/images/projects/project-details__img1.jpg" alt="Image" width={770} height={445} priority />
                                </div>
                            </div>
                            <div className="col-xl-4 col-lg-5">
                                <div className="project-details-style1__info">
                                    <ul className="project-details-style1__info-list">
                                        <li>
                                            <span>Customer :</span>
                                            <p>Michale</p>
                                        </li>
                                        <li>
                                            <span>Category :</span>
                                            <p>Organic Farming</p>
                                        </li>
                                        <li>
                                            <span>Date :</span>
                                            <p>25 January, 2025</p>
                                        </li>
                                        <li>
                                            <span>Status :</span>
                                            <p>In Process</p>
                                        </li>
                                        <li>
                                            <span>Live demo :</span>
                                            <p><Link href="#">www.farmland.com</Link></p>
                                        </li>
                                        <li>
                                            <span>Tags :</span>
                                            <p>Aggrotech, Organic, Cultivation</p>
                                        </li>
                                    </ul>
                                    <div className="project-details-style1__social">
                                        <div className="project-details-style1__social-title">
                                            <h6>Share Project</h6>
                                        </div>
                                        <ul>
                                            <li><Link href="#"><i className="icon-facebook"></i></Link></li>
                                            <li><Link href="#"><i className="icon-twitter"></i></Link></li>
                                            <li><Link href="#"><i className="icon-instagram-logo"></i></Link></li>
                                            <li><Link href="#"><i className="icon-youtube"></i></Link></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-xl-12">
                                <div className="project-details-style1__content">
                                    <div className="project-details-style1__content-title">
                                        <h2>Project Description</h2>
                                    </div>
                                    <div className="project-details-style1__content-text">
                                        <p>
                                            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem
                                            Ipsum has been the industry's standard dummy text ever since the 1500s, when an
                                            unknown printer took a galley of type and scrambled it to make a type specimen book.
                                            It has survived not only five centuries, but also the leap into electronic
                                            typesetting, remaining essentially unchanged.
                                        </p>
                                        <p>
                                            It was popularised in the 1960s with the release of Letraset sheets containing Lorem
                                            Ipsum passages, and more recently with desktop publishing software like Aldus
                                            PageMaker including versions of Lorem Ipsum. Lorem Ipsum is simply dummy text of the
                                            printing and typesetting industry. Lorem Ipsum has been the industry's standard
                                            dummy text ever since the 1500s, when an unknown printer took a galley of type and
                                            scrambled it to make a type specimen book. It has survived not only five centuries.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                

                <section className="project-details-style2">
                    <div className="container">
                        <div className="row">
                            <div className="col-xl-8 col-lg-7">
                                <div className="project-details-style2__content">
                                    <div className="project-details-style2__content-title">
                                        <h2>What We Did</h2>
                                    </div>
                                    <div className="project-details-style2__content-text">
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem
                                            Ipsum has been the industry's standard dummy text ever since the 1500s, when an
                                            unknown printer took a galley of type and scrambled it to make a type specimen book.
                                            It has survived not only five centuries, but also the leap into electronic
                                            typesetting, remaining essentially unchanged.</p>
                                    </div>
                                    <ul className="project-details-style2__content-list">
                                        <li>
                                            <div className="box"></div>
                                            <div className="text">
                                                <h3>Lorem Ipsum is simply dummy text of the printing </h3>
                                                <p>
                                                    Lorem Ipsum has been the industry's standard dummy text ever since the
                                                    1500s, when an unknown printer took a galley of type and scrambled it to
                                                    make book.
                                                </p>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="box"></div>
                                            <div className="text">
                                                <h3>Lorem Ipsum is simply dummy text of the printing </h3>
                                                <p>
                                                    Lorem Ipsum has been the industry's standard dummy text ever since the
                                                    1500s, when an unknown printer took a galley of type and scrambled it to
                                                    make book.
                                                </p>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className="col-xl-4 col-lg-5">
                                <div className="project-details-style2__img">
                                    <Image src="/assets/images/projects/project-details__img2.jpg" alt="Image" width={370} height={470} priority />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                

                <section className="project-details-style3">
                    <div className="container">
                        <div className="project-details-style3__content">
                            <div className="project-details-style3__content-title">
                                <h2>Final Results</h2>
                            </div>
                            <div className="project-details-style3__content-text">
                                <p>
                                    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
                                    been the industry's standard dummy text ever since the 1500s, when an unknown printer took a
                                    galley of type and scrambled it to make a type specimen book. It has survived not only five
                                    centuries, but also the leap into electronic typesetting, remaining essentially unchanged.
                                </p>
                                <p>
                                    It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum
                                    passages, and more recently with desktop publishing software like Aldus PageMaker including
                                    versions of Lorem Ipsum like Aldus PageMaker including.
                                </p>
                            </div>
                            <ul className="project-details-style3__content-list">
                                <li>
                                    <div className="dot"></div>
                                    <div className="text">
                                        <p>The release of Letraset sheets containing</p>
                                    </div>
                                </li>
                                <li>
                                    <div className="dot"></div>
                                    <div className="text">
                                        <p>Publishing software like Aldus</p>
                                    </div>
                                </li>
                                <li>
                                    <div className="dot"></div>
                                    <div className="text">
                                        <p>Release of Letraset sheets containing</p>
                                    </div>
                                </li>
                                <li>
                                    <div className="dot"></div>
                                    <div className="text">
                                        <p>Publishing software like Aldus</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </section>

            </Layout>
        </div>
    )
}
