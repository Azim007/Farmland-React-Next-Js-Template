import Link from "next/link";
import Image from "next/image";
import MobileMenu from "../MobileMenu";
import Menu from "../Menu";
import LoginInfo from "../LoginInfo";

// ✅ Define props type
type Header2Props = {
  scroll: boolean;
  handleMobileMenu: () => void;
  handlePopup: () => void;
};

export default function Header2({ scroll, handleMobileMenu }: Header2Props) {
  return (
    <>
      {/* main header */}
      <header className={`main-header main-header-style2 ${scroll ? "fixed-header" : ""}`}>
        
        <div className="main-header-style2__content">
            <div className="container">
                <div className="main-header-style2__content-inner">

                    <div className="main-header-style2__content-top">
                        <div className="main-header-style2__content-top-left">
                            <div className="header-logo-box-style2">
                                <Link href="/index-2">
                                    <Image src="/assets/images/resources/footer-1-logo-1.png" alt="Awesome Logo" width={221} height={42} priority />
                                </Link>
                            </div>
                            <ul className="main-header-style2__content-top-link">
                                <li>
                                    <Link href="about.html">
                                        Store Locator
                                        <i className="icon-arrow-3"></i>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="faq.html">
                                        Faq&apos;s
                                        <i className="icon-arrow-3"></i>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="blog-1.html">
                                        News
                                        <i className="icon-arrow-3"></i>
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div className="main-header-style2__content-top-right">
                            <div className="header-social-link-style2">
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
                            <div className="header-cart-icon-style1">
                                <i className="icon-empty-cart"></i>
                                <div className="text">
                                    Cart <span className="item-count">(0)</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="main-header-style2__content-bottom">
                        <div className="main-header-style2__content-bottom-left">

                            <nav className="main-menu main-menu-style2">
                                <div className="main-menu__wrapper clearfix">
                                    <div className="main-menu__wrapper-inner">
                                        <div className="sticky-logo-box-style1">
                                            <Link href="/index-2">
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

                        <div className="main-header-style2__content-bottom-right">
                            <div className="join-us-box-style1">
                                <div className="icon">
                                    <span className="icon-following"></span>
                                </div>
                                <LoginInfo/>
                            </div>
                            <div className="space-box"></div>
                            <div className="header-btn-style2">
                                <Link className="btn-one" href="/contact">
                                    <i className="icon-arrow"></i>
                                    <span className="txt">Book a Tour</span>
                                </Link>
                            </div>
                            <div className="header-phone-style2">
                                <div className="header-phone-style2-icon">
                                    <div className="header-phone-style2-icon-inner">
                                        <i className="icon-incoming-call"></i>
                                    </div>
                                </div>
                                <div className="header-phone-style2-text">
                                    <p>Let's Talk</p>
                                    <Link href="tel:80045678901">+800 45 6789 01</Link>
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
