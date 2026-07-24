'use client'
import CustomSection from '@/components/CustomSection/CustomSection'
import Header from '@/components/Header'
import GetFreeQuoteForm from '@/forms/GetFreeQuoteForm'
import Footer from '@/components/Footer/Footer'
import { websiteConfig } from '@/config/websiteConfig'
import { usePageTitle } from '@/utils/usePageTitle'

export default function GetFreeQuotePage () {
   usePageTitle(`Get Quote | ${websiteConfig.name}`);

   return (<>
      <Header />   
      <CustomSection
         textColor="white" bgColor="accent-color-70"
			customSectionConfig={{ title: "", type: "version-1", align: "left" }}
      >
         <div className="box full dfb justify-center">
            <GetFreeQuoteForm />
         </div>
      </CustomSection>
      <Footer />
   </>)
}
