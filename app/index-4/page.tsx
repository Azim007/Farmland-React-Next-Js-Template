
import Layout from "@/components/layout/Layout";
import Products_Section from "@/components/sections/home4/Products";
import Banner from "@/components/sections/home4/Banner";
import About_Section from "@/components/sections/home4/About";
import Shop_Section from "@/components/sections/home4/Shop";
import Choose_Section from "@/components/sections/home4/Choose";
import Farmed_Section from "@/components/sections/home4/Farmed";
import Progress_Section from "@/components/sections/home4/Progress";
import Team_Section from "@/components/sections/home4/Team";
import Testimonials_Section from "@/components/sections/home4/Testimonials";
import BannerTwo from "@/components/sections/home4/BannerTwo";
import Blog_Section from "@/components/sections/home4/Blog";
export default function Home_Four() {

    return (
        <div className="body-bg-1">
            <Layout headerStyle={4} footerStyle={4}>
                <Banner/>
                <Products_Section/>
                <About_Section/>
                <Shop_Section/>
                <Choose_Section/>
                <Farmed_Section/>
                <Progress_Section/>
                <Team_Section/>
                <Testimonials_Section/>
                <BannerTwo/>
                <Blog_Section/>
            </Layout>
        </div>
    )
}
