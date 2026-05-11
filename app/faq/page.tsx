'use client';
import { useEffect } from "react";
import Layout from "@/components/layout/Layout";
import Link from "next/link";
import Image from "next/image";

export default function Faq_Page() {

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
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Frequently Asked Question" breadcrumbTitleTwo="Faq&apos;s">

                <section className="faq-page">
                    <div className="container">
                        <div className="row">

                            <div className="col-xl-6 col-lg-6">
                                <div className="faq-page__left-content">
                                    <div className="sec-title-two sec-title-animation animation-style2">
                                        <div className="sub-title">
                                            <div className="icon">
                                                <Image src="/assets/images/icon/sec-title-two-icon.png" alt="Icon" width={81} height={15} priority />
                                            </div>
                                            <h4>Asked Questions</h4>
                                        </div>
                                        <h2 className="title-animation">Is There Anything <br />Else You&apos;d Like to Ask?</h2>
                                    </div>
                                    <div className="faq-page__left-content-text">
                                        <p>Our advantages The basic principle of Farmland Group is the quality of our products,
                                            which is always confirmed by the highest level of assessment.</p>
                                    </div>
                                    <ul className="faq-page__left-content-contact-info clearfix">
                                        <li>
                                            <div className="faq-page__left-content-contact-info-icon">
                                                <i className="icon-farmer"></i>
                                            </div>
                                            <div className="faq-page__left-content-contact-info-text">
                                                <h6>General enquiries</h6>
                                                <Link href="mailto:support@example.com">support@example.com</Link>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="faq-page__left-content-contact-info-icon color">
                                                <i className="icon-incoming-call"></i>
                                            </div>
                                            <div className="faq-page__left-content-contact-info-text">
                                                <h6>Customer sales enquiries</h6>
                                                <Link href="tel:480045678900">+4800 45 678 900</Link>
                                            </div>
                                        </li>
                                    </ul>


                                </div>
                            </div>

                            <div className="col-xl-6 col-lg-6">
                                <div className="services-details__faq-content faq-page__right-content">
                                    <ul className="accordion-box clearfix">
                                        <li className="accordion block active-block">
                                            <div className="acc-btn active">
                                                <div className="title">
                                                    <h3>How can we protect organic farming ?</h3>
                                                </div>
                                            </div>
                                            <div className="acc-content current">
                                                <div className="text-box">
                                                    <p>
                                                        Thornfish tope redmouth whalefish emperor angelfish Zealand
                                                        smelt snailfish long-finned char! Ballan wrasse, pikeblenny,
                                                        turbot featherback dwarf gourami wallago
                                                    </p>
                                                </div>
                                            </div>
                                        </li>
                                        <li className="accordion block">
                                            <div className="acc-btn">
                                                <div className="title">
                                                    <h3>Cras turpis felis, elementum sed mi at arcu ?</h3>
                                                </div>
                                            </div>
                                            <div className="acc-content">
                                                <div className="text-box">
                                                    <p>
                                                        Thornfish tope redmouth whalefish emperor angelfish Zealand
                                                        smelt snailfish long-finned char! Ballan wrasse, pikeblenny,
                                                        turbot featherback dwarf gourami wallago
                                                    </p>
                                                </div>
                                            </div>
                                        </li>
                                        <li className="accordion block">
                                            <div className="acc-btn">
                                                <div className="title">
                                                    <h3>Donec maximus, sapien id auctor ornare ?</h3>
                                                </div>
                                            </div>
                                            <div className="acc-content">
                                                <div className="text-box">
                                                    <p>
                                                        Thornfish tope redmouth whalefish emperor angelfish Zealand
                                                        smelt snailfish long-finned char! Ballan wrasse, pikeblenny,
                                                        turbot featherback dwarf gourami wallago
                                                    </p>
                                                </div>
                                            </div>
                                        </li>
                                        <li className="accordion block">
                                            <div className="acc-btn">
                                                <div className="title">
                                                    <h3>Vestibulum nibh risus, eleifendulputate sem ?</h3>
                                                </div>
                                            </div>
                                            <div className="acc-content">
                                                <div className="text-box">
                                                    <p>
                                                        Thornfish tope redmouth whalefish emperor angelfish Zealand
                                                        smelt snailfish long-finned char! Ballan wrasse, pikeblenny,
                                                        turbot featherback dwarf gourami wallago
                                                    </p>
                                                </div>
                                            </div>
                                        </li>
                                        <li className="accordion block">
                                            <div className="acc-btn">
                                                <div className="title">
                                                    <h3>Can I switch to a different plan?</h3>
                                                </div>
                                            </div>
                                            <div className="acc-content">
                                                <div className="text-box">
                                                    <p>
                                                        Thornfish tope redmouth whalefish emperor angelfish Zealand
                                                        smelt snailfish long-finned char! Ballan wrasse, pikeblenny,
                                                        turbot featherback dwarf gourami wallago
                                                    </p>
                                                </div>
                                            </div>
                                        </li>
                                        <li className="accordion block">
                                            <div className="acc-btn">
                                                <div className="title">
                                                    <h3>Company provides a full range of services?</h3>
                                                </div>
                                            </div>
                                            <div className="acc-content">
                                                <div className="text-box">
                                                    <p>
                                                        Thornfish tope redmouth whalefish emperor angelfish Zealand
                                                        smelt snailfish long-finned char! Ballan wrasse, pikeblenny,
                                                        turbot featherback dwarf gourami wallago
                                                    </p>
                                                </div>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

            </Layout>
        </div>
    )
}
