'use client'
import Layout from "@/components/layout/Layout";
import dynamic from 'next/dynamic'
const PortfolioFilter4 = dynamic(() => import('@/components/elements/PortfolioFilter4'), { ssr: false,})

export default function Project_Page_Four() {

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Projects Masonry Fullwidth" breadcrumbTitleTwo="Fullwidth">

                <PortfolioFilter4/>

            </Layout>
        </div>
    )
}
