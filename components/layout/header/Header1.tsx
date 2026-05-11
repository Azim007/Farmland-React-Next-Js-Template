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

export default function Header1({ scroll, handleMobileMenu, handlePopup }: Header1Props) {
  return (
    <>
      {/* main header */}
      <header className={`main-header main-header-style1 ${scroll ? "fixed-header" : ""}`}>

        <div className="main-header-style1__content">
            <div className="container">
                <div className="main-header-style1__content-inner">

                    <div className="main-header-style1__content-top">

                        <div className="main-header-style1__content-top-left">
                            <div className="icon-holder">
                                <i className="icon-wheat"></i>
                            </div>
                            <div className="text-box">
                                <p><span>Order Today -</span> Straight from Our Farm to You!</p>
                            </div>
                            <div className="btn-box">
                                <Link href="#"><i className="icon-arrow"></i></Link>
                            </div>
                        </div>
                        <div className="main-header-style1__content-top-right">
                            <div className="header-phone-style1">
                                <div className="icon">
                                    <i className="icon-incoming-call"></i>
                                </div>
                                <div className="text">
                                    <p><Link href="tel:80045678901">+800 45 6789 01</Link> Quality, Just a Call Away!</p>
                                </div>
                            </div>
                            <div className="header-social-link-style1">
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
                        </div>
                    </div>

                    <div className="main-header-style1__content-bottom">
                        <div className="main-header-style1__content-bottom-left">
                            <div className="header-logo-box-style1">
                                <Link href="/">
                                    <Image src="/assets/images/resources/logo-1.png" alt="Awesome Logo" width={221} height={42} priority />
                                </Link>
                            </div>
                            
                            <nav className="main-menu main-menu-style1">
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
                            </nav>
                            
                        </div>

                        <div className="main-header-style1__content-bottom-right">
                            <div className="box-search-style1">
                                <Link href="#" className="search-toggler" onClick={handlePopup}>
                                    <span className="icon-search"></span>
                                </Link>
                            </div>
                            <div className="header-cart-btn-style1">
                                <div className="cart-icon">
                                    <span className="icon-empty-cart"></span>
                                </div>
                            </div>
                            <div className="header-btn-style1">
                                <Link className="btn-one" href="/contact">
                                    <i className="icon-arrow"></i>
                                    <span className="txt">Book a Tour</span>
                                </Link>
                            </div>

                            <div className="header-address-style1">
                                <div className="icon">
                                    <Image src="/assets/images/icon/address-icon1.png" alt="Icon" width={44} height={30} priority /> 
                                </div>
                                <div className="text">
                                    <h4>Brisbane,qld 4000</h4>
                                </div>
                                <Link href="/contact" className="btn-box1">
                                    <i className="icon-arrow"></i>
                                </Link>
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
