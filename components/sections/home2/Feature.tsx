import Image from "next/image";
import Link from "next/link";
import VideoModal from "@/components/elements/VideoPopup";
import RoundTextScript from "@/components/elements/CircleText";


export default function Feature_Section() {
  return (
    <>
        <section className="features-style1">
            <RoundTextScript />
            <div className="features-style1__bg"
                style={{ backgroundImage: "url(/assets/images/backgrounds/features-v1__bg.jpg)" }}>
            </div>
            <div className="features-style1__round"></div>
            <div className="features-style1__img">
                <Image src="/assets/images/resources/features-v1-1.png" alt="Image" width={943} height={756} priority />
            </div>
            <div className="features-style1__bg-gradient"></div>

            <div className="container">
                <div className="features-style1__content-one">
                    <div className="features-style1__inner">
                        <ul className="features-style1__list">
                            <li>
                                <div className="single-features-style1">
                                    <div className="single-features-style1__inner">
                                        <div className="single-features-style1__content">
                                            <div className="single-features-style1__content-icon">
                                                <span className="icon-check-mark"><span className="path1"></span><span
                                                        className="path2"></span><span className="path3"></span><span
                                                        className="path4"></span><span className="path5"></span><span
                                                        className="path6"></span><span className="path7"></span></span>
                                            </div>
                                            <div className="single-features-style1__content-title">
                                                <h4><Link href="#">Maintain <br />Hygiene</Link></h4>
                                            </div>
                                        </div>

                                    </div>
                                    <div className="single-features-style1__content-overlay">
                                        <p>Committed <br />to Sustainable and <br />Natural Farming <br />for Future.</p>
                                    </div>
                                </div>
                            </li>
                            <li>
                                <div className="single-features-style1">
                                    <div className="single-features-style1__inner">
                                        <div className="single-features-style1__content">
                                            <div className="single-features-style1__content-icon">
                                                <span className="icon-check-mark"><span className="path1"></span><span
                                                        className="path2"></span><span className="path3"></span><span
                                                        className="path4"></span><span className="path5"></span><span
                                                        className="path6"></span><span className="path7"></span></span>
                                            </div>
                                            <div className="single-features-style1__content-title">
                                                <h4><Link href="#">Handle <br />Animals Gently</Link></h4>
                                            </div>
                                        </div>

                                    </div>
                                    <div className="single-features-style1__content-overlay">
                                        <p>Committed <br />to Sustainable and <br />Natural Farming <br />for Future.</p>
                                    </div>
                                </div>
                            </li>
                        </ul>
                        <ul className="features-style1__list two">
                            <li>
                                <div className="single-features-style1">
                                    <div className="single-features-style1__inner">
                                        <div className="single-features-style1__content">
                                            <div className="single-features-style1__content-icon">
                                                <span className="icon-check-mark"><span className="path1"></span><span
                                                        className="path2"></span><span className="path3"></span><span
                                                        className="path4"></span><span className="path5"></span><span
                                                        className="path6"></span><span className="path7"></span></span>
                                            </div>
                                            <div className="single-features-style1__content-title">
                                                <h4><Link href="#">Ask Before <br />Feeding</Link></h4>
                                            </div>
                                        </div>

                                    </div>
                                    <div className="single-features-style1__content-overlay">
                                        <p>Committed <br />to Sustainable and <br />Natural Farming <br />for Future.</p>
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </div>
                    <div className="features-style1__inner">
                        <ul className="features-style1__list three">
                            <li>
                                <div className="single-features-style1">
                                    <div className="single-features-style1__inner">
                                        <div className="single-features-style1__content">
                                            <div className="single-features-style1__content-icon">
                                                <span className="icon-check-mark"><span className="path1"></span><span
                                                        className="path2"></span><span className="path3"></span><span
                                                        className="path4"></span><span className="path5"></span><span
                                                        className="path6"></span><span className="path7"></span></span>
                                            </div>
                                            <div className="single-features-style1__content-title">
                                                <h4><Link href="#">Report Any <br />Concerns</Link></h4>
                                            </div>
                                        </div>

                                    </div>
                                    <div className="single-features-style1__content-overlay">
                                        <p>Committed <br />to Sustainable and <br />Natural Farming <br />for Future.</p>
                                    </div>
                                </div>
                            </li>
                        </ul>
                        <ul className="features-style1__list">
                            <li>
                                <div className="single-features-style1">
                                    <div className="single-features-style1__inner">
                                        <div className="single-features-style1__content">
                                            <div className="single-features-style1__content-icon">
                                                <span className="icon-check-mark"><span className="path1"></span><span
                                                        className="path2"></span><span className="path3"></span><span
                                                        className="path4"></span><span className="path5"></span><span
                                                        className="path6"></span><span className="path7"></span></span>
                                            </div>
                                            <div className="single-features-style1__content-title">
                                                <h4><a href="#">Follow Farm <br />Guidelines</a></h4>
                                            </div>
                                        </div>

                                    </div>
                                    <div className="single-features-style1__content-overlay">
                                        <p>Committed <br />to Sustainable and <br />Natural Farming <br />for Future.</p>
                                    </div>
                                </div>
                            </li>
                            <li>
                                <div className="single-features-style1">
                                    <div className="single-features-style1__inner">
                                        <div className="single-features-style1__content">
                                            <div className="single-features-style1__content-icon">
                                                <span className="icon-check-mark"><span className="path1"></span><span
                                                        className="path2"></span><span className="path3"></span><span
                                                        className="path4"></span><span className="path5"></span><span
                                                        className="path6"></span><span className="path7"></span></span>
                                            </div>
                                            <div className="single-features-style1__content-title">
                                                <h4><Link href="#">Promote <br />Farm Safety</Link></h4>
                                            </div>
                                        </div>

                                    </div>
                                    <div className="single-features-style1__content-overlay">
                                        <p>Committed <br />to Sustainable and <br />Natural Farming <br />for Future.</p>
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="features-style1__content-two">
                    <div className="features-style1__content-two-inner">
                        <div className="features-style1__content-two-round">
                            <div className="features-style1__content-two-round-text">
                                Discover Our Harvest Journey! .
                            </div>
                            <div className="features-style1__content-two-video">
                                <VideoModal/>
                            </div>
                        </div>
                        <div className="features-style1__content-two-title">
                            <h2>Raising Healthy Livestock with <br />Honesty and Care.</h2>
                        </div>
                        <div className="features-style1__content-two-btn">
                            <Link href="/contact">
                                <i className="icon-arrow"></i>
                                Book an Appointment
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}