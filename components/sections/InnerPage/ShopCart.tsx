"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

export default function ShopCart() {
const [products, setProducts] = useState<Product[]>([
    {
      id: 1,
      name: "Crisp Carrots",
      price: 599.0,
      image: "/assets/images/shop/cart-thumb-1.jpg",
      quantity: 1,
    },
    {
      id: 2,
      name: "Juicy Grapes",
      price: 680.0,
      image: "/assets/images/shop/cart-thumb-2.jpg",
      quantity: 1,
    },
    {
      id: 3,
      name: "Crunchy Almonds",
      price: 680.0,
      image: "/assets/images/shop/cart-thumb-3.jpg",
      quantity: 1,
    },
]);


const handleIncrease = (id: number) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
};


const handleDecrease = (id: number) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item
      )
    );
};


const handleChange = (id: number, value: number) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, value || 1) }
          : item
      )
    );
};


  const handleRemove = (id: number) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  };

const cartTotal = products.reduce(
    (total, item) => total + item.price * item.quantity,
    0
);

const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-BD", {
      style: "currency",
      currency: "BDT",
}).format(price);

  return (
    <section className="cart-area">
        <div className="container">
            {products.length === 0 && <p>Your cart is empty</p>}

            {products.length > 0 && (
            <>
                <div className="row">
                    <div className="col-xl-12">
                        <div className="cart-table-box">
                            
                            <div className="cart-info">
                                <div className="left">
                                    <h4>
                                        Your Cart: <span>{products.length} Items</span>
                                    </h4>
                                    </div>
                                    <div className="right">
                                    <h4>
                                        Total: <span>{formatPrice(cartTotal)}</span>
                                    </h4>
                                </div>
                            </div>
                            
                            <div className="table-outer">
                                <table className="cart-table">
                                    <thead className="cart-header clearfix">
                                        <tr>
                                        <th className="prod-column">Product</th>
                                        <th className="hide-me"></th>
                                        <th>Quantity</th>
                                        <th className="price">Price</th>
                                        <th>Total</th>
                                        <th>Remove</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {products.map((product) => {
                                        const subTotal =
                                            product.price * product.quantity;

                                        return (
                                            <tr key={product.id}>
                                                <td colSpan={2} className="prod-column">
                                                    <div className="column-box">

                                                    {/* Image */}
                                                    <div className="prod-thumb">
                                                        <Link href="#">
                                                        <Image
                                                            src={product.image}
                                                            alt={product.name}
                                                            width={78}
                                                            height={78}
                                                        />
                                                        </Link>
                                                    </div>

                                                    {/* Title */}
                                                    <div className="title">
                                                        <h3 className="prod-title">
                                                        {product.name}
                                                        </h3>
                                                    </div>
                                                    </div>
                                                </td>
                                                <td className="qty">
                                                    <div className="input-box">
                                                    <button
                                                        onClick={() =>
                                                        handleDecrease(product.id)
                                                        }
                                                    >
                                                        -
                                                    </button>

                                                    <input
                                                        type="number"
                                                        value={product.quantity}
                                                        min={1}
                                                        onChange={(e) =>
                                                        handleChange(
                                                            product.id,
                                                            Number(e.target.value)
                                                        )
                                                        }
                                                    />

                                                    <button
                                                        onClick={() =>
                                                        handleIncrease(product.id)
                                                        }
                                                    >
                                                        +
                                                    </button>
                                                    </div>
                                                </td>
                                                <td className="price">
                                                    {formatPrice(product.price)}
                                                </td>
                                                <td className="sub-total">
                                                    {formatPrice(subTotal)}
                                                </td>
                                                <td>
                                                    <div
                                                    className="remove"
                                                    onClick={() =>
                                                        handleRemove(product.id)
                                                    }
                                                    style={{ cursor: "pointer" }}
                                                    >
                                                    <span className="icon-forbidden-mark" />
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="row">
                    <div className="col-xl-12">
                        <div className="cart-button-box">
                            <div className="apply-coupon">
                                <div className="inner">
                                    <input type="text" name="coupon-code" placeholder="Enter Coupon Code..." />
                                    <div className="apply-coupon-button">
                                        <button className="btn-one" type="submit">
                                            <i className="icon-arrow"></i>
                                            <span className="txt">Apply Coupon</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div className="update-cart-btn-box">
                                <button className="btn-one black" type="button">
                                    <i className="icon-arrow"></i>
                                    <span className="txt">Update Cart</span>
                                </button>
                                <button className="btn-one" type="button">
                                    <i className="icon-arrow"></i>
                                    <span className="txt">Checkout Now</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </>
            )}
        </div>
    </section>
  );
}