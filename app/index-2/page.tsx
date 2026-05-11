
import Layout from "@/components/layout/Layout";
import Faq_Section from "@/components/sections/home1/Faq";
import About_Section from "@/components/sections/home2/About";
import Banner from "@/components/sections/home2/Banner";
import Blog_Section from "@/components/sections/home2/Blog";
import Feature_Section from "@/components/sections/home2/Feature";
import Pricing_Section from "@/components/sections/home2/Pricing";
import Products_Section from "@/components/sections/home2/Products";
import Progress_Section from "@/components/sections/home2/Progress";
import Project_Section from "@/components/sections/home2/Project";
import Service_Section from "@/components/sections/home2/Service";
import Testimonials_Section from "@/components/sections/home2/Testimonials";
export default function Home_Two() {

    return (
        <div className="body-bg-1">
            <Layout headerStyle={2} footerStyle={2}>
                <Banner/>
                <Products_Section/>
                <About_Section/>
                <Service_Section/>
                <Feature_Section/>
                <Project_Section/>
                <Progress_Section/>
                <Pricing_Section/>
                <Faq_Section/>
                <Blog_Section/>
                <Testimonials_Section/>
            </Layout>
        </div>
    )
}
