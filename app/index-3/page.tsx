
import Layout from "@/components/layout/Layout";
import Activities_Section from "@/components/sections/home3/Activities";
import About_Section from "@/components/sections/home3/About";
import Banner from "@/components/sections/home3/Banner";
import Counter_Section from "@/components/sections/home3/Counter";
import Farmed_Section from "@/components/sections/home3/Farmed";
import Processing_Section from "@/components/sections/home3/Processing";
import Products_Section from "@/components/sections/home3/Products";
import Shop_Section from "@/components/sections/home3/Shop";
import Feature_Section from "@/components/sections/home2/Feature";
import Blog_Section from "@/components/sections/home3/Blog";
export default function Home_Three() {

    return (
        <div className="body-bg-1">
            <Layout headerStyle={3} footerStyle={3}>
                <Banner/>
                <Processing_Section/>
                <Products_Section/>
                <About_Section/>
                <Counter_Section/>
                <Farmed_Section/>
                <Activities_Section/>
                <Shop_Section/>
                <Feature_Section/>
                <Blog_Section/>
            </Layout>
        </div>
    )
}
