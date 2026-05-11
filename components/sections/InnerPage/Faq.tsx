'use client';
import { useEffect } from "react";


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
    </>
  )
}