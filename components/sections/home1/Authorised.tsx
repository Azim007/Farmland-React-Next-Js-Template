
import Image from "next/image";


export default function Authorised_Section() {
  return (
    <>
        <section className="authorised-person-style1">
            <div className="container">
                <div className="authorised-person-style1__inner">
                    <div className="authorised-person-style1__big-title">
                        <div className="authorised-person-style1__big-title-shape">
                            <Image src="/assets/images/shapes/authorised-person-v1-shape4.png" alt="Shape" width={139} height={125} priority />
                        </div>
                        <div className="authorised-person-style1__big-title__bg"
                            style={{ backgroundImage: "url(/assets/images/resources/authorised-person-style1__big-title-bg.jpg)" }}>
                        </div>
                        <h1>Pure& Fresh.</h1>
                    </div>
                    <div className="authorised-person-style1__left">
                        <div className="authorised-person-style1__left-shape1">
                            <Image src="/assets/images/shapes/authorised-person-v1-shape1.png" alt="Image" width={98} height={80} priority />
                        </div>
                        <div className="authorised-person-style1__left-shape2">
                            <Image src="/assets/images/shapes/authorised-person-v1-shape2.png" alt="Image" width={75} height={61} priority />
                        </div>
                        <div className="authorised-person-style1__left-inner">
                            <div className="authorised-person-style1__left-top">
                                <div className="authorised-person-style1__left-title">
                                    <h4>Top Rated</h4>
                                </div>
                                <ul className="authorised-person-style1__left-rating">
                                    <li><i className="icon-rate-star-button"></i></li>
                                    <li><i className="icon-rate-star-button"></i></li>
                                    <li><i className="icon-rate-star-button"></i></li>
                                    <li><i className="icon-rate-star-button"></i></li>
                                    <li><i className="icon-rate-star-button"></i></li>
                                </ul>
                                <div className="authorised-person-style1__left-text">
                                    <p>From 1.2Million Customers</p>
                                </div>
                            </div>
                            <div className="authorised-person-style1__left-bottom">
                                <h4>4.9 out of 5</h4>
                            </div>
                        </div>
                    </div>
                    <div className="authorised-person-style1__img">
                        <Image src="/assets/images/resources/authorised-person-v1-1.png" alt="Image" width={492} height={448} priority />
                    </div>
                    <div className="authorised-person-style1__right">
                        <div className="authorised-person-style1__right-shape">
                            <Image src="/assets/images/shapes/authorised-person-v1-shape3.png" alt="Shape" width={250} height={229} priority />
                        </div>
                        <div className="authorised-person-style1__right-inner">
                            <div className="authorised-person-style1__right-icon">
                                <Image src="/assets/images/icon/quote-1.png" alt="Icon" width={218} height={161} priority />
                            </div>
                            <div className="authorised-person-style1__right-text">
                                <p>Committed to sustainable farming for a healthier future.</p>
                            </div>
                            <div className="authorised-person-style1__right-bottom">
                                <div className="authorised-person-style1__right-signature">
                                    <Image src="/assets/images/resources/signature1.png" alt="Signature" width={146} height={40} priority />
                                </div>
                                <div className="authorised-person-style1__right-title">
                                    <h4>G.Davidson,</h4>
                                    <p>Founder</p>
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