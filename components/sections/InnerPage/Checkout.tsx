'use client';
import { useEffect } from "react";
import CustomSelect from "@/components/elements/CustomSelect";


export default function Checkout() {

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


  const options = [
        { value: "0", label: "Albania" },
        { value: "1", label: "Canada" },
        { value: "2", label: "India" },
        { value: "3", label: "Bangladesh" },
    ];

    const handleSelectChange = (value: string) => {
        console.log("Selected value:", value);
    };
  
  return (
    <>
        <section className="checkout-area">
            <div className="container">
                <div className="row">
                    <div className="col-xl-12 col-lg-12">
                        
                        <div className="checkout_inner-box">
                            <form method="post" action="checkout.html">
                                <div className="row">

                                    <div className="col-xl-8 col-lg-7">
                                        <div className="checkout-form">
                                            
                                            <div className="checkout-form-box1">
                                                <div className="shop-page-title">
                                                    <h2>Contact Info</h2>
                                                    <div className="border-box"></div>
                                                </div>
                                                <div className="row">
                                                    <div className="col-xl-12">
                                                        <div className="field-input">
                                                            <input type="tel" name="phone" placeholder="Phone"
                                                                pattern="[0-9]{3}-[0-9]{2}-[0-9]{3}" required />
                                                        </div>
                                                        <div className="field-input">
                                                            <input type="email" name="email"
                                                                placeholder="Email Address" required />
                                                        </div>
                                                        <div className="checked-box2">
                                                            <input type="checkbox" name="skipper1" id="skipper"
                                                                defaultChecked />
                                                            <label htmlFor="skipper">
                                                                <span></span>Get Product Updates & Offers
                                                            </label>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            <div className="form-box2">
                                                <div className="shop-page-title">
                                                    <h2>Shipping Address</h2>
                                                    <div className="border-box"></div>
                                                </div>
                                                <div className="row">
                                                    <div className="col-lg-6">
                                                        <div className="field-input">
                                                            <input type="text" name="ffname"
                                                                placeholder="First Name" required />
                                                        </div>
                                                    </div>
                                                    <div className="col-lg-6">
                                                        <div className="field-input">
                                                            <input type="text" name="flname"
                                                                placeholder="Last Name" required />
                                                        </div>
                                                    </div>
                                                    <div className="col-lg-12">
                                                        <div className="field-input">
                                                            <input type="text" name="faddress"
                                                                placeholder="Address" />
                                                        </div>
                                                    </div>
                                                    <div className="col-lg-12">
                                                        <div className="field-input">
                                                            <input type="text" name="fcity" placeholder="City" />
                                                        </div>
                                                    </div>
                                                    <div className="col-lg-6">
                                                        <div className="field-input">
                                                            <div className="select-box clearfix">
                                                                <CustomSelect options={options}  placeholder="State" onChange={handleSelectChange} />
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="col-lg-6">
                                                        <div className="field-input">
                                                            <input type="text" name="zipcode"
                                                                placeholder="Pincode" />
                                                        </div>
                                                    </div>
                                                    <div className="col-lg-12">
                                                        <div className="checked-box2">
                                                            <input type="checkbox" name="skipper1" id="skipper-2"
                                                                defaultChecked />
                                                            <label htmlFor="skipper-2"><span></span>
                                                                Save for future shopping
                                                            </label>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="col-xl-4 col-lg-5">
                                        <div className="product-details-info-box">
                                            <div className="product-details-info-box__inner">
                                                <ul className="product-name">
                                                    <li className="product-name_list">
                                                        <h4>Remington 870</h4>
                                                        <p>$599.00*2 = <span>$1198.00</span></p>
                                                    </li>
                                                    <li className="product-name_list">
                                                        <h4>Benelli M4</h4>
                                                        <p>$680.00*1 = <span>$680.00</span></p>
                                                    </li>
                                                </ul>

                                                <ul className="value-info">
                                                    <li>
                                                        <h5>Sub total</h5>
                                                        <p><span>$1878.00</span></p>
                                                    </li>
                                                    <li>
                                                        <h5>Shipping</h5>
                                                        <p>$30</p>
                                                    </li>
                                                    <li>
                                                        <h5>Tax</h5>
                                                        <p>$0.00</p>
                                                    </li>
                                                </ul>
                                                <div className="total-value-box">
                                                    <h3>Total (Including Tax)</h3>
                                                    <h4>$1908.00</h4>
                                                </div>

                                                <div className="button-box">
                                                    <button className="btn-one" type="submit">
                                                        <i className="icon-arrow"></i>
                                                        <span className="txt">
                                                            Continue
                                                        </span>
                                                    </button>
                                                </div>

                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </form>
                        </div>
                        

                        <div className="payment-info">
                            <div className="shop-page-title">
                                <h2>Choose a Payment Method</h2>
                                <div className="border-box"></div>
                            </div>

                            <div className="payment-info-content">
                                <ul className="accordion-box">

                                    <li className="accordion block active-block">
                                        <div className="acc-btn active">
                                            <h3>Direct Bank Transfer</h3>
                                        </div>
                                        <div className="acc-content current">
                                            <div className="payment-input-box">
                                                <form method="post" action="checkout.html">
                                                    <div className="row">
                                                        <div className="col-xl-6">
                                                            <div className="input-box">
                                                                <input type="text" name="card_name"
                                                                    placeholder="Name on the Card" required />
                                                            </div>
                                                        </div>
                                                        <div className="col-xl-6">
                                                            <div className="input-box">
                                                                <input type="text" name="card_number"
                                                                    placeholder="Card Number" required />
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="row">
                                                        <div className="col-xl-3">
                                                            <div className="input-box">
                                                                <input type="text" name="expiry_date"
                                                                    placeholder="Expiry Date" required />
                                                            </div>
                                                        </div>
                                                        <div className="col-xl-3">
                                                            <div className="input-box">
                                                                <input type="text" name="security_code"
                                                                    placeholder="Security Code" required />
                                                            </div>
                                                        </div>
                                                        <div className="col-xl-6">
                                                            <div className="button-box">
                                                                <button className="btn-one" type="submit">
                                                                    <i className="icon-arrow"></i>
                                                                    <span className="txt">Make Payment</span>
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </form>
                                            </div>
                                        </div>
                                    </li>

                                    <li className="accordion block">
                                        <div className="acc-btn">
                                            <h3>Credit Card / Debit Card</h3>
                                        </div>
                                        <div className="acc-content">
                                            <div className="payment-input-box">
                                                <form method="post" action="checkout.html">
                                                    <div className="row">
                                                        <div className="col-xl-6">
                                                            <div className="input-box">
                                                                <input type="text" name="card_name"
                                                                    placeholder="Name on the Card" required />
                                                            </div>
                                                        </div>
                                                        <div className="col-xl-6">
                                                            <div className="input-box">
                                                                <input type="text" name="card_number"
                                                                    placeholder="Card Number" required />
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="row">
                                                        <div className="col-xl-3">
                                                            <div className="input-box">
                                                                <input type="text" name="expiry_date"
                                                                    placeholder="Expiry Date" required />
                                                            </div>
                                                        </div>
                                                        <div className="col-xl-3">
                                                            <div className="input-box">
                                                                <input type="text" name="security_code"
                                                                    placeholder="Security Code" required />
                                                            </div>
                                                        </div>
                                                        <div className="col-xl-6">
                                                            <div className="button-box">
                                                                <button className="btn-one" type="submit">
                                                                    <i className="icon-arrow"></i>
                                                                    <span className="txt">Make Payment</span>
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </form>
                                            </div>
                                        </div>
                                    </li>

                                    <li className="accordion block">
                                        <div className="acc-btn">
                                            <h3>Cheque Payment</h3>
                                        </div>
                                        <div className="acc-content">
                                            <div className="payment-input-box">
                                                <form method="post" action="checkout.html">
                                                    <div className="row">
                                                        <div className="col-xl-6">
                                                            <div className="input-box">
                                                                <input type="text" name="card_name"
                                                                    placeholder="Name on the Card" required />
                                                            </div>
                                                        </div>
                                                        <div className="col-xl-6">
                                                            <div className="input-box">
                                                                <input type="text" name="card_number"
                                                                    placeholder="Card Number" required />
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="row">
                                                        <div className="col-xl-3">
                                                            <div className="input-box">
                                                                <input type="text" name="expiry_date"
                                                                    placeholder="Expiry Date" required />
                                                            </div>
                                                        </div>
                                                        <div className="col-xl-3">
                                                            <div className="input-box">
                                                                <input type="text" name="security_code"
                                                                    placeholder="Security Code" required />
                                                            </div>
                                                        </div>
                                                        <div className="col-xl-6">
                                                            <div className="button-box">
                                                                <button className="btn-one" type="submit">
                                                                    <i className="icon-arrow"></i>
                                                                    <span className="txt">Make Payment</span>
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </form>
                                            </div>
                                        </div>
                                    </li>

                                    <li className="accordion block">
                                        <div className="acc-btn">
                                            <h3>Other Payment</h3>
                                        </div>
                                        <div className="acc-content">
                                            <div className="payment-input-box">
                                                <form method="post" action="checkout.html">
                                                    <div className="row">
                                                        <div className="col-xl-6">
                                                            <div className="input-box">
                                                                <input type="text" name="card_name"
                                                                    placeholder="Name on the Card" required />
                                                            </div>
                                                        </div>
                                                        <div className="col-xl-6">
                                                            <div className="input-box">
                                                                <input type="text" name="card_number"
                                                                    placeholder="Card Number" required />
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="row">
                                                        <div className="col-xl-3">
                                                            <div className="input-box">
                                                                <input type="text" name="expiry_date"
                                                                    placeholder="Expiry Date" required />
                                                            </div>
                                                        </div>
                                                        <div className="col-xl-3">
                                                            <div className="input-box">
                                                                <input type="text" name="security_code"
                                                                    placeholder="Security Code" required />
                                                            </div>
                                                        </div>
                                                        <div className="col-xl-6">
                                                            <div className="button-box">
                                                                <button className="btn-one" type="submit">
                                                                    <i className="icon-arrow"></i>
                                                                    <span className="txt">Make Payment</span>
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </form>
                                            </div>
                                        </div>
                                    </li>

                                </ul>
                            </div>
                        </div>


                    </div>
                </div>
            </div>
        </section>
    </>
  )
}