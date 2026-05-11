
import Layout from "@/components/layout/Layout";

export default function Account_Page() {

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="My Account" breadcrumbTitleThree="Shop" breadcrumbTitleTwo="My Account">

                <section className="account-style1">
                    <div className="container">
                        <div className="row">

                            <div className="col-xl-4 col-lg-4">
                                <div className="login-form">
                                    <div className="inner-title">
                                        <h3>Login Here</h3>
                                        <div className="border-box"></div>
                                    </div>
                                    <form action="#">
                                        <div className="login-form__inner">
                                            <div className="input-field">
                                                <label>User Name</label>
                                                <input type="text" name="username" placeholder="" />
                                            </div>
                                            <div className="input-field">
                                                <label>Password</label>
                                                <input type="text" name="password" placeholder="" />
                                            </div>
                                            <div className="checked-box1">
                                                <input type="checkbox" name="remember" id="rememberMe" defaultChecked />
                                                <label htmlFor="rememberMe">
                                                    <span></span>Remember me
                                                </label>
                                            </div>
                                            <div className="btn-box">
                                                <button className="btn-one" type="submit">
                                                    <i className="icon-arrow"></i>
                                                    <span className="txt">Login</span>
                                                </button>
                                            </div>
                                            <div className="forgot-password">
                                                <a href="#">Forgot Password</a>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>


                            <div className="col-xl-8 col-lg-8">
                                <div className="register-form">
                                    <div className="inner-title">
                                        <h2>Register Now</h2>
                                        <div className="border-box"></div>
                                    </div>
                                    <div className="register-form__inner">
                                        <form action="#">
                                            <div className="row">

                                                <div className="col-xl-6 col-lg-6 col-md-6">
                                                    <div className="register-form__inner-content">
                                                        <div className="input-field">
                                                            <label>First Name</label>
                                                            <input type="text" name="fname" placeholder="" />
                                                        </div>

                                                        <div className="input-field">
                                                            <label>Email</label>
                                                            <input type="text" name="email" placeholder="" />
                                                        </div>

                                                        <div className="input-field">
                                                            <label>Password</label>
                                                            <input type="text" name="password" placeholder="" />
                                                        </div>

                                                        <div className="btn-box">
                                                            <button className="btn-one" type="submit">
                                                                <i className="icon-arrow"></i>
                                                                <span className="txt">Register</span>
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="col-xl-6 col-lg-6 col-md-6">
                                                    <div className="register-form__inner-content register-form__inner-content--1 ">
                                                        <div className="input-field">
                                                            <label>Last Address</label>
                                                            <input type="text" name="laddress" placeholder="" />
                                                        </div>
                                                        <div className="input-field">
                                                            <label>Phone Num</label>
                                                            <input type="text" name="phonenum" placeholder="" />
                                                        </div>
                                                        <div className="input-field">
                                                            <label>Confirm Password</label>
                                                            <input type="text" name="confirmpass" placeholder="" />
                                                        </div>
                                                        <div className="checked-box2">
                                                            <input type="checkbox" name="agree" id="agree" defaultChecked/>
                                                            <label htmlFor="agree">
                                                                <span></span>
                                                                I agree to all the privacy policy, terms & conditions.
                                                            </label>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                        </form>
                                    </div>
                                </div>
                            </div>


                        </div>
                    </div>
                </section>

            </Layout>
        </div>
    )
}
