'use client';
import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";


export default function Faq_Section() {

    useEffect(() => {
    const accBtns = document.querySelectorAll<HTMLDivElement>(".acc-btn");

    accBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const parent = btn.closest(".accordion.block");
        const content = parent?.querySelector(".acc-content");

        // close all
        document.querySelectorAll(".accordion.block").forEach((block) => {
          block.classList.remove("active-block");
          block
            .querySelector(".acc-btn")
            ?.classList.remove("active");
          (block.querySelector(".acc-content") as HTMLElement)?.classList.remove("current");
        });

        // open selected
        if (parent && content) {
          parent.classList.add("active-block");
          btn.classList.add("active");
          content.classList.add("current");
        }
      });
    });

    return () => {
      accBtns.forEach((btn) => {
        btn.replaceWith(btn.cloneNode(true)); // remove event listeners cleanly
      });
    };
  }, []);
  
  return (
    <>
        <section className="faq-style1">
            <div className="container">
                <div className="row">
                    <div className="col-xl-6">
                        <div className="faq-style1__contact">
                            <div className="faq-style1__contact-img">
                                <Image src="/assets/images/resources/faq-v1-1.png" alt="Image" width={433} height={400} priority />
                            </div>
                            <div className="faq-style1__contact-inner">
                                <div className="faq-style1__contact-list">
                                    <ul>
                                        <li>
                                            <div className="icon">
                                                <i className="icon-incoming-call"></i>
                                            </div>
                                            <div className="text">
                                                <h4>Address</h4>
                                                <p>
                                                    <Link href="tel:+80045678901&02">+800 45 6789 01 & 02</Link>
                                                </p>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="icon">
                                                <i className="icon-mail"></i>
                                            </div>
                                            <div className="text">
                                                <h4>Email</h4>
                                                <p>
                                                    <Link href="mailto:getsupport@farmland.com">getsupport@farmland.com</Link>
                                                </p>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="icon">
                                                <i className="icon-map-point"></i>
                                            </div>
                                            <div className="text">
                                                <h4>Address</h4>
                                                <p>Farm Lane Brisbane,QLD 4000</p>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="icon">
                                                <i className="icon-alarm-clock"></i>
                                            </div>
                                            <div className="text">
                                                <h4>Farm Hours</h4>
                                                <p>Mon - Sat: 8.00am to 5.30pm</p>
                                            </div>
                                        </li>
                                    </ul>
                                    <div className="faq-style1__contact-social">
                                        <h4>Social Connect</h4>
                                        <ul>
                                            <li>
                                                <Link href="#"><i className="icon-facebook"></i></Link>
                                            </li>
                                            <li>
                                                <Link href="#"><i className="icon-twitter"></i></Link>
                                            </li>
                                            <li>
                                                <Link href="#"><i className="icon-instagram-logo"></i></Link>
                                            </li>
                                            <li>
                                                <Link href="#"><i className="icon-youtube"></i></Link>
                                            </li>
                                            <li>
                                                <Link href="#"><i className="icon-vimeo"></i></Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-6">
                        <div className="faq-style1__content">
                            <div className="sec-title sec-title-animation animation-style2">
                                <div className="sub-title">
                                    <div className="icon">
                                        <i className="icon-hat"></i>
                                    </div>
                                    <h4>Faq&apos;s</h4>
                                </div>
                                <h2 className="title-animation">Everything You Need <br />to Know</h2>
                            </div>
                            <div className="faq-style1__content-inner">
                                <ul className="accordion-box clearfix">
                                    <li className="accordion block active-block">
                                        <div className="acc-btn active">
                                            <div className="title">
                                                <h3>Do you use chemical pesticides?</h3>
                                            </div>
                                        </div>
                                        <div className="acc-content current">
                                            <div className="text-box">
                                                <p>
                                                    No, we follow organic and sustainable farming methods for
                                                    healthy crops and soil.
                                                </p>
                                            </div>
                                        </div>
                                    </li>
                                    <li className="accordion block">
                                        <div className="acc-btn">
                                            <div className="title">
                                                <h3>Can I visit the farm?</h3>
                                            </div>
                                        </div>
                                        <div className="acc-content">
                                            <div className="text-box">
                                                <p>
                                                    No, we follow organic and sustainable farming methods for
                                                    healthy crops and soil.
                                                </p>
                                            </div>
                                        </div>
                                    </li>
                                    <li className="accordion block">
                                        <div className="acc-btn">
                                            <div className="title">
                                                <h3>Do you deliver farm produce?</h3>
                                            </div>
                                        </div>
                                        <div className="acc-content">
                                            <div className="text-box">
                                                <p>
                                                    No, we follow organic and sustainable farming methods for
                                                    healthy crops and soil.
                                                </p>
                                            </div>
                                        </div>
                                    </li>
                                    <li className="accordion block">
                                        <div className="acc-btn">
                                            <div className="title">
                                                <h3>What payment methods do you accept?</h3>
                                            </div>
                                        </div>
                                        <div className="acc-content">
                                            <div className="text-box">
                                                <p>
                                                    No, we follow organic and sustainable farming methods for
                                                    healthy crops and soil.
                                                </p>
                                            </div>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                            <div className="faq-style1__btn">
                                <Link href="faq.html">
                                    <i className="icon-arrow"></i>
                                    Explore All Faq&apos;s
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}