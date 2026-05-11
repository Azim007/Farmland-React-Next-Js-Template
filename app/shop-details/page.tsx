
import Layout from "@/components/layout/Layout";
import ShopDetails from "@/components/sections/InnerPage/ShopDetails";

export default function ShopDetails_Page() {

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Product Details" breadcrumbTitleTwo="Product Details">

                <ShopDetails/>

            </Layout>
        </div>
    )
}
