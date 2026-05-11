import Link from "next/link";
import Image from "next/image";
import MobileMenu from "../MobileMenu";
import Menu from "../Menu";

// ✅ Define props type
type Header1Props = {
  scroll: boolean;
  handleMobileMenu: () => void;
  handlePopup: () => void;
};

export default function Header4({ scroll, handleMobileMenu, handlePopup }: Header1Props) {
  return (
    <>
      {/* main header */}
      <header className={`main-header main-header-style4 ${scroll ? "fixed-header" : ""}`}>

        <div className="main-header-style4__content">
            <div className="container">
                <div className="main-header-style4__content-inner">
                    <div className="main-header-logo-style4">
                        <Link href="index.html">
                            <div className="main-header-logo-style4__shape"
                                style={{ backgroundImage: "url(/assets/images/shapes/main-header-logo-style4-shape.png)" }}>
                            </div>
                            <Image src="/assets/images/resources/logo-2.png" alt="Awesome Logo" width={221} height={42} priority />
                        </Link>
                    </div>

                    <div className="main-header-style4__content-top">
                        <div className="main-header-style4__content-top-inner">
                            <div className="main-header-style4__content-top-left">
                                <ul className="main-header-style4__top-left-content">
                                    <li>
                                        <div className="icon">
                                            <i className="icon-wheat"></i>
                                        </div>
                                        <div className="text">
                                            <p><Link href="#">Get a custom estimation now</Link>
                                            </p>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="icon">
                                            <i className="icon-arrow"></i>
                                        </div>
                                        <div className="text">
                                            <p><Link href="tel:1212345678900">Request a Quote</Link></p>
                                        </div>
                                    </li>
                                </ul>
                            </div>

                            <div className="main-header-style4__content-top-right">
                                <div className="main-header-style4__social-search-and-cart-box">
                                    <ul className="main-header-style4__social">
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
                                    <div className="main-header-style4__search-box">
                                        <Link href="#" className="search-toggler" onClick={handlePopup}>
                                            Search
                                            <span className="icon-search"></span>
                                        </Link>
                                    </div>
                                    <div className="main-header-style4__cart-box">
                                        <Link href="#">
                                            <span className="icon-empty-cart"></span>
                                            Cart
                                            <div className="main-header-style4__cart-count">(0)</div>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="main-header-style4__content-contact-info-box">
                        <ul className="main-header-style4__content-contact-info-list">
                            <li>
                                <div className="icon">
                                    <span className="icon-incoming-call"></span>
                                </div>
                                <div className="content">
                                    <h4>Phone</h4>
                                    <p><Link href="tel:8004567890102">+800 45 6789 01 & 02</Link></p>
                                </div>
                            </li>
                            <li>
                                <div className="icon">
                                    <span className="icon-map-point"></span>
                                </div>
                                <div className="content">
                                    <h4>Address</h4>
                                    <p>Farm Lane, Brisbane, QLD 4000</p>
                                </div>
                            </li>
                        </ul>
                        <ul className="main-header-style4__content-contact-info-list two">
                            <li>
                                <div className="icon">
                                    <span className="icon-mail"></span>
                                </div>
                                <div className="content">
                                    <h4>Email</h4>
                                    <p><Link href="mailto:support@farmland.com">support@farmland.com</Link></p>
                                </div>
                            </li>
                            <li>
                                <div className="icon">
                                    <span className="icon-alarm-clock"></span>
                                </div>
                                <div className="content">
                                    <h4>Farm Hours</h4>
                                    <p>Mon - Sat: 8 am to 5.30pm</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="main-header-style4__content-bottom">
                        <div className="container">
                            <div className="main-header-style4__content-bottom-inner">
                                <div className="main-header-style4__content-bottom-middle">
                                    
                                    <nav className="main-menu main-menu-style4">
                                        <div className="main-menu__wrapper clearfix">
                                            <div className="main-menu__wrapper-inner">
                                                <div className="sticky-logo-box-style1">
                                                    <Link href="/index-4">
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
