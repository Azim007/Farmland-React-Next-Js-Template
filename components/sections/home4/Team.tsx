
import Image from "next/image";
import Link from "next/link";


export default function Team_Section() {
  return (
    <>
        <section className="team-style1">
            <div className="container">
                <div className="team-style1__top">
                    <div className="sec-title sec-title-animation animation-style2">
                        <div className="sub-title">
                            <div className="icon">
                                <i className="icon-hat"></i>
                            </div>
                            <h4>Our Team</h4>
                        </div>
                        <h2 className="title-animation">Passionate Farming Family</h2>
                    </div>
                    <div className="team-style1__btn">
                        <Link href="/team">
                            <i className="icon-arrow"></i>
                            View All Members
                        </Link>
                    </div>
                </div>
                <div className="row">

                    <div className="col-xl-3 col-lg-6 col-md-6">
                        <div className="single-team-style1">
                            <div className="single-team-style1__img">
                                <div className="single-team-style1__img-inner">
                                    <Image src="/assets/images/team/team-v1-1.jpg" alt="Image" width={270} height={370} priority />
                                </div>
                                <div className="single-team-style1__img-designation">
                                    <div className="single-team-style1__img-designation-inner">
                                        <span>35+ years of farming</span>
                                    </div>
                                </div>
                            </div>
                            <div className="single-team-style1__content">
                                <div className="single-team-style1__content-top">
                                    <h3><Link href="/team">M.Taylor</Link></h3>
                                    <p>Founder and Ceo</p>
                                </div>
                                <div className="single-team-style1__content-bottom">
                                    <div className="single-team-style1__content-bottom-btn">
                                        <Link href="/team" className="btn-box1">
                                            <i className="icon-arrow"></i>
                                        </Link>
                                        <Link className="btn-one" href="/team">
                                            <i className="icon-arrow"></i>
                                            <span className="txt">Profile</span>
                                        </Link>
                                    </div>
                                    <div className="single-team-style1__content-bottom-social">
                                        <ul>
                                            <li>
                                                <Link href="https://www.facebook.com/">
                                                    <i className="icon-facebook"></i>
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
                    
                    <div className="col-xl-3 col-lg-6 col-md-6">
                        <div className="single-team-style1">
                            <div className="single-team-style1__img">
                                <div className="single-team-style1__img-inner">
                                    <Image src="/assets/images/team/team-v1-2.jpg" alt="Image" width={270} height={370} priority />
                                </div>
                                <div className="single-team-style1__img-designation">
                                    <div className="single-team-style1__img-designation-inner">
                                        <span>16+ years of farming</span>
                                    </div>
                                </div>
                            </div>
                            <div className="single-team-style1__content">
                                <div className="single-team-style1__content-top">
                                    <h3><Link href="/team">J.Smith</Link></h3>
                                    <p>Head of Livestock Care</p>
                                </div>
                                <div className="single-team-style1__content-bottom">
                                    <div className="single-team-style1__content-bottom-btn">
                                        <Link href="/team" className="btn-box1">
                                            <i className="icon-arrow"></i>
                                        </Link>
                                        <Link className="btn-one" href="/team">
                                            <i className="icon-arrow"></i>
                                            <span className="txt">Profile</span>
                                        </Link>
                                    </div>
                                    <div className="single-team-style1__content-bottom-social">
                                        <ul>
                                            <li>
                                                <Link href="https://www.facebook.com/">
                                                    <i className="icon-facebook"></i>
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
                    
                    <div className="col-xl-3 col-lg-6 col-md-6">
                        <div className="single-team-style1">
                            <div className="single-team-style1__img">
                                <div className="single-team-style1__img-inner">
                                    <Image src="/assets/images/team/team-v1-3.jpg" alt="Image" width={270} height={370} priority />
                                </div>
                                <div className="single-team-style1__img-designation">
                                    <div className="single-team-style1__img-designation-inner">
                                        <span>08+ years of farming</span>
                                    </div>
                                </div>
                            </div>
                            <div className="single-team-style1__content">
                                <div className="single-team-style1__content-top">
                                    <h3><Link href="/team">S.Olivia</Link></h3>
                                    <p>Quality Control Manager</p>
                                </div>
                                <div className="single-team-style1__content-bottom">
                                    <div className="single-team-style1__content-bottom-btn">
                                        <Link href="/team" className="btn-box1">
                                            <i className="icon-arrow"></i>
                                        </Link>
                                        <Link className="btn-one" href="/team">
                                            <i className="icon-arrow"></i>
                                            <span className="txt">Profile</span>
                                        </Link>
                                    </div>
                                    <div className="single-team-style1__content-bottom-social">
                                        <ul>
                                            <li>
                                                <Link href="https://www.facebook.com/">
                                                    <i className="icon-facebook"></i>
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
                    
                    <div className="col-xl-3 col-lg-6 col-md-6">
                        <div className="single-team-style1">
                            <div className="single-team-style1__img">
                                <div className="single-team-style1__img-inner">
                                    <Image src="/assets/images/team/team-v1-4.jpg" alt="Image" width={270} height={370} priority />
                                </div>
                                <div className="single-team-style1__img-designation">
                                    <div className="single-team-style1__img-designation-inner">
                                        <span>12+ years of farming</span>
                                    </div>
                                </div>
                            </div>
                            <div className="single-team-style1__content">
                                <div className="single-team-style1__content-top">
                                    <h3><Link href="/team">D.Brown</Link></h3>
                                    <p>Sales & Customer Relations</p>
                                </div>
                                <div className="single-team-style1__content-bottom">
                                    <div className="single-team-style1__content-bottom-btn">
                                        <Link href="/team" className="btn-box1">
                                            <i className="icon-arrow"></i>
                                        </Link>
                                        <Link className="btn-one" href="/team">
                                            <i className="icon-arrow"></i>
                                            <span className="txt">Profile</span>
                                        </Link>
                                    </div>
                                    <div className="single-team-style1__content-bottom-social">
                                        <ul>
                                            <li>
                                                <Link href="https://www.facebook.com/">
                                                    <i className="icon-facebook"></i>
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
            </div>
        </section>
    </>
  )
}