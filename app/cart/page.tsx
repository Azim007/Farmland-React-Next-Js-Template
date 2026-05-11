
import Layout from "@/components/layout/Layout";
import ShopCart from "@/components/sections/InnerPage/ShopCart";

export default function Cart_Page() {

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Shopping Cart" breadcrumbTitleTwo="Shopping Cart">

                <ShopCart/>

            </Layout>
        </div>
    )
}
