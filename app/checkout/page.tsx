
import Layout from "@/components/layout/Layout";
import Checkout from "@/components/sections/InnerPage/Checkout";

export default function Checkout_Page() {

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Checkout" breadcrumbTitleTwo="Checkout">

                <Checkout/>

            </Layout>
        </div>
    )
}
