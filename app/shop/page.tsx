
import Layout from "@/components/layout/Layout";
import ProductPage from "@/components/sections/InnerPage/ProductPage";

export default function Shop_Page() {

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Products" breadcrumbTitleTwo="Products">

                <ProductPage/>

            </Layout>
        </div>
    )
}
