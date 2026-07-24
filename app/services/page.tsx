'use client'
import CustomSection from '@/components/CustomSection/CustomSection'
import Footer from '@/components/Footer/Footer'
import Header from '@/components/Header'
import SectionBannerTitle from '@/components/SectionBannerTitle'
import Services from '@/components/Services/Services'
import { websiteConfig } from '@/config/websiteConfig'
import { usePageTitle } from '@/utils/usePageTitle'

export default function ServicePage () {
   usePageTitle(`Services | ${websiteConfig.name}`);
   
   return (<>
      <Header />
      <SectionBannerTitle
         eyebrow='services'
         title="Our Services"
         description="What we do"
      />
      <CustomSection 
         textColor="black" bgColor="#fafafa"
         customSectionConfig={{
            title: "".toUpperCase(),
            titleSize: "l", type: "version-1", align: "left"
         }}
      >
         <Services
            type="style-2"
            services={websiteConfig.services}
            nameSize="m"
         />
      </CustomSection>
      <Footer />  
   </>)
}
