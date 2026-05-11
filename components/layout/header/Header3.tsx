import Link from "next/link";
import Image from "next/image";
import MobileMenu from "../MobileMenu";
import Menu from "../Menu";
import LoginInfo from "../LoginInfo";

// ✅ Define props type
type Header1Props = {
  scroll: boolean;
  handleMobileMenu: () => void;
  handlePopup: () => void;
};

export default function Header3({ scroll, handleMobileMenu, handlePopup }: Header1Props) {
  return (
    <>
      {/* main header */}
      <header className={`main-header main-header-style3 ${scroll ? "fixed-header" : ""}`}>

            <div className="main-header-style3__content">
                <div className="container">
                    <div className="main-header-style3__content-inner">

                        <div className="main-header-style3__content-top">
                            <div className="main-header-style3__content-top-bg"
                                style={{ backgroundImage: "url(/assets/images/backgrounds/header-v3-top__bg.png)" }}>
                            </div>
                            <div className="main-header-style3__content-top-inner">
                                <div className="main-header-style3__content-top-left">
                                    <ul className="main-header-style3__content-top-link">
                                        <li>
                                            <Link href="/contact">
                                                Store Locator
                                                <i className="icon-arrow-3"></i>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/faq">
                                                Faq&apos;s
                                                <i className="icon-arrow-3"></i>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/blog-1">
                                                News
                                                <i className="icon-arrow-3"></i>
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                                <div className="main-header-style3__content-top-middle">
                                    <div className="main-header-phone-style3">
                                        <div className="main-header-phone-style3__icon">
                                            <i className="icon-incoming-call"></i>
                                        </div>
                                        <div className="main-header-phone-style3__text">
                                            <h4>Talk to Us for Fresh Deals</h4>
                                            <Link href="tel:+80045678901">+800 45 6789 01</Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="main-header-style3__content-top-right">
                                    <div className="header-social-link-style3">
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
                                            <li>
                                                <Link href="https://www.instagram.com/">
                                                    <i className="icon-instagram-logo"></i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="https://www.youtube.com/">
                                                    <i className="icon-youtube"></i>
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="box-search-style2">
                                        <Link href="#" className="search-toggler" onClick={handlePopup}>
                                            Search
                                            <span className="icon-search"></span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="main-header-style3__content-bottom">
                            <div className="main-header-style3__content-bottom-inner">
                                <div className="main-header-style3__content-bottom-left">
                                    <div className="main-header-logo-style3">
                                        <Link href="/index-3">
                                            <Image src="/assets/images/resources/logo-1.png" alt="Awesome Logo" width={221} height={42} priority />
                                        </Link>
                                    </div>
                                </div>

                                <div className="main-header-style3__content-bottom-middle">

                                    <nav className="main-menu main-menu-style3">
                                        <div className="main-menu__wrapper clearfix">
                                            <div className="main-menu__wrapper-inner">
                                                <div className="sticky-logo-box-style1">
                                                    <Link href="/index-3">
                                                        <Image src="/assets/images/resources/stricky-v1-1.png" alt="Awesome Logo" width={221} height={42} priority /> 
                                                    </Link>
                                                </div>
                                                <div className="main-menu-style1__left">
                                                    <div className="main-menu-box">
                                                        <Link href="#" className="mobile-nav__toggler" onClick={handleMobileMenu}>
                                                            <i className="fa fa-bars"></i>
                                                        </Link>

                                                        <Menu/>

                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </nav>
                                </div>

                                <div className="main-header-style3__content-bottom-right">
                                    <div className="join-us-box-style2">
                                        <div className="icon">
                                            <span className="icon-following"></span>
                                        </div>
                                        <LoginInfo/>
                                    </div>
                                    <div className="header-btn-style3">
                                        <Link className="btn-one" href="/contact">
                                            <i className="icon-arrow"></i>
                                            <span className="txt">Book a Tour</span>
                                        </Link>
                                    </div>
                                </div>

                            </div>

                        </div>
                    </div>
                </div>
            </div>

        {/* sticky header */}
        <div className={`stricky-header stricky-header--style1 stricked-menu main-menu ${scroll ? "animated slideInDown" : ""}`}>
          <div className="sticky-header__content">
                <div className="main-menu__wrapper clearfix">
                    <div className="main-menu__wrapper-inner">
                        <div className="sticky-logo-box-style1">
                            <Link href="/">
                                <Image src="/assets/images/resources/stricky-v1-1.png" alt="Awesome Logo" width={221} height={42} priority />
                            </Link>
                        </div>
                        <div className="main-menu-style1__left">
                            <div className="main-menu-box">
                                <Link href="#" className="mobile-nav__toggler" onClick={handleMobileMenu}>
                                    <i className="fa fa-bars"></i>
                                </Link>

                                <Menu/>

                            </div>
                            <div className="header-btn-style1 header-sticky-btn-one">
                                <Link className="btn-one" href="/contact">
                                    <i className="icon-arrow"></i>
                                    <span className="txt">Book a Tour</span>
                                </Link>
                            </div>
                        </div>
                        
                    </div>

                </div>
            </div>
        </div>

        {/* ✅ Fixed MobileMenu props */}
        <MobileMenu
          isSidebar={false}
          handleMobileMenu={handleMobileMenu}
        />
      </header>
    </>
  );
}
