
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

type MobileMenuProps = {
  isSidebar: boolean;
  handleMobileMenu: () => void;
};

export default function MobileMenu({ handleMobileMenu }: MobileMenuProps) {
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);

  const toggleDropdown = (key: number) => {
    if (activeDropdown === key) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(key);
    }
  };

  return (
    <>
      {/* Mobile Menu */}
      <div className="mobile-nav__wrapper">
        <div className="mobile-nav__overlay mobile-nav__toggler" onClick={handleMobileMenu}></div>
        <div className="mobile-nav__content">
          <span className="mobile-nav__close mobile-nav__toggler" onClick={handleMobileMenu}>
            <i className="fa fa-times-circle"></i>
          </span>

          <div className="logo-box">
              <Link href="/" aria-label="logo image">
                  <Image src="/assets/images/resources/mobile-nav-logo-1.png" alt="Image" width={221} height={42} priority />
              </Link>
          </div>

          <div className="mobile-nav-search-box">
              <form className="search-form" action="#">
                  <input placeholder="Keyword" type="text" />
                  <button type="submit">
                      <i className="fa fa-search"></i>
                  </button>
              </form>
          </div>

          <div className="mobile-nav__container">
            <ul className="main-menu__list">

              {/* Home */}
              <li className={`dropdown ${activeDropdown === 1 ? "current" : ""}`}>
                <Link href="#">Home</Link>
                <ul style={{ display: activeDropdown === 1 ? "block" : "none" }}>
                  <li><Link href="/" onClick={handleMobileMenu}>Home Page 01</Link></li>
                  <li><Link href="/index-2" onClick={handleMobileMenu}>Home Page 02</Link></li>
                  <li><Link href="/index-3" onClick={handleMobileMenu}>Home Page 03</Link></li>
                  <li><Link href="/index-4" onClick={handleMobileMenu}>Home Page 04</Link></li>
                </ul>
                <div className={`dropdown-btn ${activeDropdown === 1 ? "open" : ""}`} onClick={() => toggleDropdown(1)}>
                  <span className="fa fa-angle-right" />
                </div>
              </li>

              {/* About */}
              <li className={`dropdown ${activeDropdown === 2 ? "current" : ""}`}>
                <Link href="#">About</Link>
                <ul style={{ display: activeDropdown === 2 ? "block" : "none" }}>
                  <li><Link href="/about" onClick={handleMobileMenu}>About Us</Link></li>
                  <li><Link href="/history" onClick={handleMobileMenu}>Our History</Link></li>
                  <li><Link href="/team" onClick={handleMobileMenu}>Team</Link></li>
                  <li><Link href="/pricing" onClick={handleMobileMenu}>Pricing Table</Link></li>
                  <li><Link href="/faq" onClick={handleMobileMenu}>Faq&apos;s</Link></li>
                  <li><Link href="/error" onClick={handleMobileMenu}>404</Link></li>
                  <li><Link href="/coming-soon" onClick={handleMobileMenu}>Coming Soon</Link></li>
                </ul>
                <div className={`dropdown-btn ${activeDropdown === 2 ? "open" : ""}`} onClick={() => toggleDropdown(2)}>
                  <span className="fa fa-angle-right" />
                </div>
              </li>

              {/* Projects */}
              <li className={`dropdown ${activeDropdown === 3 ? "current" : ""}`}>
                <Link href="#">Projects</Link>
                <ul style={{ display: activeDropdown === 3 ? "block" : "none" }}>
                  <li><Link href="/project-1" onClick={handleMobileMenu}>Projects 2 column</Link></li>
                  <li><Link href="/project-2" onClick={handleMobileMenu}>Projects 3 column</Link></li>
                  <li><Link href="/project-3" onClick={handleMobileMenu}>Projects Masonry</Link></li>
                  <li><Link href="/project-4" onClick={handleMobileMenu}>Projects Maso Fullwidth</Link></li>
                  <li><Link href="/project-details" onClick={handleMobileMenu}>Projects Details</Link></li>
                </ul>
                <div className={`dropdown-btn ${activeDropdown === 3 ? "open" : ""}`} onClick={() => toggleDropdown(3)}>
                  <span className="fa fa-angle-right" />
                </div>
              </li>

              {/* Services */}
              <li className={`dropdown ${activeDropdown === 4 ? "current" : ""}`}>
                <Link href="#">Services</Link>
                <ul style={{ display: activeDropdown === 4 ? "block" : "none" }}>
                  <li><Link href="/services" onClick={handleMobileMenu}>View all Services</Link></li>
                  <li><Link href="/service-single-1-fresh-produce" onClick={handleMobileMenu}>Fresh Produce</Link></li>
                  <li><Link href="/service-single-2-dairy-products" onClick={handleMobileMenu}>Dairy Products</Link></li>
                  <li><Link href="/service-single-3-livestock" onClick={handleMobileMenu}>Livestock</Link></li>
                  <li><Link href="/service-single-4-poultry-eggs" onClick={handleMobileMenu}>Poultry & Eggs</Link></li>
                  <li><Link href="/service-single-5-grains-cereals" onClick={handleMobileMenu}>Grains & Cereals</Link></li>
                  <li><Link href="/service-single-6-herbs-spices" onClick={handleMobileMenu}>Herbs & Spices</Link></li>
                  <li><Link href="/service-single-7-natural-carrots" onClick={handleMobileMenu}>Natural Carrots</Link></li>
                </ul>
                <div className={`dropdown-btn ${activeDropdown === 4 ? "open" : ""}`} onClick={() => toggleDropdown(4)}>
                  <span className="fa fa-angle-right" />
                </div>
              </li>

              {/* Blog */}
              <li className={`dropdown ${activeDropdown === 5 ? "current" : ""}`}>
                <Link href="#">Blog</Link>
                <ul style={{ display: activeDropdown === 5 ? "block" : "none" }}>
                  <li><Link href="/blog-1" onClick={handleMobileMenu}>Blog Style 01</Link></li>
                  <li><Link href="/blog-2" onClick={handleMobileMenu}>Blog Style 02</Link></li>
                  <li><Link href="/blog-3" onClick={handleMobileMenu}>Blog Style 03</Link></li>
                  <li><Link href="/blog-4" onClick={handleMobileMenu}>Blog Style 04</Link></li>
                  <li><Link href="/blog-single" onClick={handleMobileMenu}>Single Post</Link></li>
                </ul>
                <div className={`dropdown-btn ${activeDropdown === 5 ? "open" : ""}`} onClick={() => toggleDropdown(5)}>
                  <span className="fa fa-angle-right" />
                </div>
              </li>

              {/* Shop */}
              <li className={`dropdown ${activeDropdown === 6 ? "current" : ""}`}>
                <Link href="#">Shop</Link>
                <ul style={{ display: activeDropdown === 6 ? "block" : "none" }}>
                  <li><Link href="/shop" onClick={handleMobileMenu}>Products</Link></li>
                  <li><Link href="/shop-details" onClick={handleMobileMenu}>Product Details</Link></li>
                  <li><Link href="/cart" onClick={handleMobileMenu}>Shopping Cart</Link></li>
                  <li><Link href="/checkout" onClick={handleMobileMenu}>Checkout</Link></li>
                  <li><Link href="/account" onClick={handleMobileMenu}>Account</Link></li>
                </ul>
                <div className={`dropdown-btn ${activeDropdown === 6 ? "open" : ""}`} onClick={() => toggleDropdown(6)}>
                  <span className="fa fa-angle-right" />
                </div>
              </li>

              {/* Contact */}
              <li><Link href="/contact">Contact</Link></li>

            </ul>
          </div>

          <ul className="mobile-nav__contact list-unstyled">
              <li>
                  <i className="fa fa-envelope"></i>
                  <Link href="mailto:info@example.com">info@example.com</Link>
              </li>
              <li>
                  <i className="fa fa-phone-alt"></i>
                  <a href="tel:123456789">444 000 777 66</a>
              </li>
          </ul>
          <div className="mobile-nav__social">
              <Link href="#" className="fab fa-twitter"></Link>
              <Link href="#" className="fab fa-facebook-square"></Link>
              <Link href="#" className="fab fa-pinterest-p"></Link>
              <Link href="#" className="fab fa-instagram"></Link>
          </div>
        </div>

      </div>

      {/* Overlay */}
      <div
        className="nav-overlay"
      />
    </>
  );
}
