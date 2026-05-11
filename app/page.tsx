
import Layout from "@/components/layout/Layout";
import About_Section from "@/components/sections/home1/About";
import Activities_Section from "@/components/sections/home1/Activities";
import Authorised_Section from "@/components/sections/home1/Authorised";
import Banner from "@/components/sections/home1/Banner";
import Blog_Section from "@/components/sections/home1/Blog";
import Choose_Section from "@/components/sections/home1/Choose";
import Counter_Section from "@/components/sections/home1/Counter";
import Faq_Section from "@/components/sections/home1/Faq";
import Feature_Section from "@/components/sections/home1/Feature";
import Products_Section from "@/components/sections/home1/Products";
import Project_Section from "@/components/sections/home1/Project";
import Testimonials_Section from "@/components/sections/home1/Testimonials";
import Wedo_Section from "@/components/sections/home1/Wedo";
export default function Home_One() {

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1}>
                <Banner/>
                <Wedo_Section/>
                <Authorised_Section/>
                <About_Section/>
                <Counter_Section/>
                <Products_Section/>
                <Activities_Section/>
                <Choose_Section/>
                <Feature_Section/>
                <Project_Section/>
                <Testimonials_Section/>
                <Blog_Section/>
                <Faq_Section/>
            </Layout>
        </div>
    )
}
