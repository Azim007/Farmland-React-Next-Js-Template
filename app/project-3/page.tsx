'use client'
import Layout from "@/components/layout/Layout";
import dynamic from 'next/dynamic'
const PortfolioFilter3 = dynamic(() => import('@/components/elements/PortfolioFilter3'), { ssr: false,})

export default function Project_Page_Three() {

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Projects Masonry" breadcrumbTitleTwo="Projects Masonry">

                <PortfolioFilter3/>

            </Layout>
        </div>
    )
}
