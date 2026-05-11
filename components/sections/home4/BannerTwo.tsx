
import Link from "next/link";
import Image from "next/image";
import RoundTextScript from "@/components/elements/CircleText";

export default function BannerTwo() {
  return (
    <>
        <section className="banner-style1">
            <RoundTextScript />
            <div className="banner-style1__bg" style={{ backgroundImage: "url(/assets/images/backgrounds/banner-v1__bg.jpg)" }}>
                <div className="section-bottom-shape" style={{ backgroundImage: "url(/assets/images/shapes/section-bottom-shape.png)" }}></div>
            </div>
            <div className="container">
                <div className="banner-style1__content">
                    <div className="banner-style1__shape1">
                        <Image src="/assets/images/shapes/banner-v1__shape1.png" alt="Shape" width={241} height={242} priority />
                    </div>
                    <div className="banner-style1__shape2">
                        <Image src="/assets/images/shapes/banner-v1__shape5.png" alt="Shape" width={79} height={96} priority />
                    </div>
                    <div className="banner-style1__shape3">
                        <Image src="/assets/images/shapes/banner-v1__shape2.png" alt="Shape" width={185} height={180} priority />
                    </div>
                    <div className="banner-style1__shape4">
                        <Image src="/assets/images/shapes/banner-v1__shape4.png" alt="Shape" width={199} height={185} priority />
                    </div>
                    <div className="banner-style1__shape5">
                        <Image src="/assets/images/shapes/banner-v1__shape3.png" alt="Shape" width={152} height={150} priority />
                    </div>

                    <div className="banner-style1__content-inner">
                        <div className="banner-style1__curved-top main-slider-style2__curved-top">
                            Guaranteed 100% Farm-Fresh Goodness
                        </div>
                        <div className="banner-style1__curved-bottom main-slider-style2__curved-bottom">
                            Guaranteed 100% Farm-Fresh Goodness
                        </div>
                        <div className="banner-style1__sub-title">
                            <h5>welcome to farmland</h5>
                        </div>
                        <div className="banner-style1__big-title">
                            <h2>Pure & Fresh</h2>
                        </div>
                        <div className="banner-style1__title">
                            <h3>Sustainable Dairy Excellence...</h3>
                        </div>
                        <div className="banner-style1__btn">
                            <Link className="btn-one" href="/shop">
                                <i className="icon-arrow"></i>
                                <span className="txt">Start Shopping</span>
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    </>
  )
}