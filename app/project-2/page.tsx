'use client'
import Layout from "@/components/layout/Layout";
import dynamic from 'next/dynamic'
const PortfolioFilter2 = dynamic(() => import('@/components/elements/PortfolioFilter2'), { ssr: false,})

export default function Project_Page_Two() {

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Projects 3 Columns Grid" breadcrumbTitleTwo="3 Columns Grid">

                <PortfolioFilter2/>

            </Layout>
        </div>
    )
}
