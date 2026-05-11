"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Menu() {
  const pathname = usePathname();

  // Checks if a path is active
  const isActive = (path: string) => pathname === path;

  // Checks if a parent dropdown should be active
  const isDropdownActive = (paths: string[]) => paths.some((path) => pathname.startsWith(path));

  return (
    <ul className="main-menu__list">

        {/* Home */}
        <li className={`dropdown ${isDropdownActive([
            "/index-2",
            "/index-3",
            "/index-4",
            ]) || isActive("/")
            ? "current"
            : ""
        }`}>
            <Link href="#">Home</Link>
            <ul className="megamenu clearfix">
            <li className={isActive("/") ? "current" : ""}><Link href="/">Home Page 01</Link></li>
            <li className={isActive("/index-2") ? "current" : ""}><Link href="/index-2">Home Page 02</Link></li>
            <li className={isActive("/index-3") ? "current" : ""}><Link href="/index-3">Home Page 03</Link></li>
            <li className={isActive("/index-4") ? "current" : ""}><Link href="/index-4">Home Page 04</Link></li>
            </ul>
      </li>

      {/* About Dropdown */}
      <li className={`dropdown ${isDropdownActive(["/about", "/history", "/team", "/project-1", "/project-2", "/project-3", "/project-4", "/project-details", "/pricing", "/faq", "/error", "/coming-soon"]) ? "current" : ""}`}>
        <Link href="#">About</Link>
        <ul>
          <li className={isActive("/about") ? "current" : ""}><Link href="/about">About Us</Link></li>
          <li className={isActive("/history") ? "current" : ""}><Link href="/history">Our History</Link></li>
          <li className={isActive("/team") ? "current" : ""}><Link href="/team">Team</Link></li>

          {/* About Sub Dropdown */}
          <li className={`dropdown ${isDropdownActive(["/project-1", "/project-2", "/project-3", "/project-4", "/project-details"]) ? "current" : ""}`}>
            <Link href="#">Projects</Link>
            <ul>
              <li className={isActive("/project-1") ? "current" : ""}><Link href="/project-1">Projects 2 column</Link></li>
              <li className={isActive("/project-2") ? "current" : ""}><Link href="/project-2">Projects 3 column</Link></li>
              <li className={isActive("/project-3") ? "current" : ""}><Link href="/project-3">Projects Masonry</Link></li>
              <li className={isActive("/project-4") ? "current" : ""}><Link href="/project-4">Projects Maso Fullwidth</Link></li>
              <li className={isActive("/project-details") ? "current" : ""}><Link href="/project-details">Projects Details</Link></li>
            </ul>
          </li>

          <li className={isActive("/pricing") ? "current" : ""}><Link href="/pricing">Pricing Table</Link></li>
          <li className={isActive("/faq") ? "current" : ""}><Link href="/faq">Faq&apos;s</Link></li>
          <li className={isActive("/error") ? "current" : ""}><Link href="/error">404</Link></li>
          <li className={isActive("coming-soon") ? "current" : ""}><Link href="/coming-soon">Coming Soon</Link></li>
        </ul>
            
      </li>

      {/* Services Dropdown */}
      <li className={`dropdown ${isDropdownActive(["/services", "/service-single-1-fresh-produce", "/service-single-2-dairy-products", "/service-single-3-livestock", "/service-single-4-poultry-eggs", "/service-single-5-grains-cereals", "/service-single-6-herbs-spices", "/service-single-7-natural-carrots"]) ? "current" : ""}`}>
        <Link href="#">Services</Link>
        <ul>
          <li className={isActive("/services") ? "current" : ""}><Link href="/services">View all Services</Link></li>
          <li className={isActive("/service-single-1-fresh-produce") ? "current" : ""}><Link href="/service-single-1-fresh-produce">Fresh Produce</Link></li>
          <li className={isActive("/service-single-2-dairy-products") ? "current" : ""}><Link href="/service-single-2-dairy-products">Dairy Products</Link></li>
          <li className={isActive("/service-single-3-livestock") ? "current" : ""}><Link href="/service-single-3-livestock">Livestock</Link></li>
          <li className={isActive("/service-single-4-poultry-eggs") ? "current" : ""}><Link href="/service-single-4-poultry-eggs">Poultry & Eggs</Link></li>
          <li className={isActive("/service-single-5-grains-cereals") ? "current" : ""}><Link href="/service-single-5-grains-cereals">Grains & Cereals</Link></li>
          <li className={isActive("/service-single-6-herbs-spices") ? "current" : ""}><Link href="/service-single-6-herbs-spices">Herbs & Spices</Link></li>
          <li className={isActive("/service-single-7-natural-carrots") ? "current" : ""}><Link href="/service-single-7-natural-carrots">Natural Carrots</Link></li>
        </ul>
      </li>

      {/* Blog Dropdown */}
      <li className={`dropdown ${isDropdownActive(["/blog-1", "/blog-2", "/blog-3", "/blog-4", "/blog-single"]) ? "current" : ""}`}>
        <Link href="#">Blog</Link>
        <ul>
          <li className={isActive("/blog-1") ? "current" : ""}><Link href="/blog-1">Blog Style 01</Link></li>
          <li className={isActive("/blog-2") ? "current" : ""}><Link href="/blog-2">Blog Style 02</Link></li>
          <li className={isActive("/blog-3") ? "current" : ""}><Link href="/blog-3">Blog Style 03</Link></li>
          <li className={isActive("/blog-4") ? "current" : ""}><Link href="/blog-4">Blog Style 04</Link></li>
          <li className={isActive("/blog-single") ? "current" : ""}><Link href="/blog-single">Single Post</Link></li>
        </ul>
      </li>

      {/* Shop Dropdown */}
      <li className={`dropdown ${isDropdownActive(["/shop", "/shop-details", "/cart", "/checkout", "/account"]) ? "current" : ""}`}>
        <Link href="#">Shop</Link>
        <ul>
          <li className={isActive("/shop") ? "current" : ""}><Link href="/shop">Products</Link></li>
          <li className={isActive("/shop-details") ? "current" : ""}><Link href="/shop-details">Product Details</Link></li>
          <li className={isActive("/cart") ? "current" : ""}><Link href="/cart">Shopping Cart</Link></li>
          <li className={isActive("/checkout") ? "current" : ""}><Link href="/checkout">Checkout</Link></li>
          <li className={isActive("/account") ? "current" : ""}><Link href="/account">Account</Link></li>
        </ul>
      </li>

      {/* Contact */}
      <li className={isActive("/contact") ? "current" : ""}><Link href="/contact">Contact</Link></li>

    </ul>
  );
}
