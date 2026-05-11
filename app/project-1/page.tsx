'use client'
import Layout from "@/components/layout/Layout";
import dynamic from 'next/dynamic'
const PortfolioFilter1 = dynamic(() => import('@/components/elements/PortfolioFilter1'), { ssr: false,})

export default function Project_Page_One() {

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Projects 2 Columns Grid" breadcrumbTitleTwo="2 Columns Grid">

                <PortfolioFilter1/>

            </Layout>
        </div>
    )
}
