'use client'
import CustomSection from '@/components/CustomSection/CustomSection'
import Footer from '@/components/Footer/Footer'
import Header from '@/components/Header'
import ImageGallery from '@/components/ImageGallery/ImageGallery'
import SectionBannerTitle from '@/components/SectionBannerTitle'
import { websiteConfig } from '@/config/websiteConfig'
import { usePageTitle } from '@/utils/usePageTitle'
import { useParams } from 'next/navigation'

export default function ServiceItemPage () {
   const params = useParams<{ serviceId: string }>();
   const serviceId = params.serviceId;
   const service = websiteConfig.services.find(s => (s.id == serviceId));

   usePageTitle(`${service?.name!} | ${websiteConfig.name}`);

   return (<>
      <Header />
      <SectionBannerTitle
         eyebrow='service'
         title={service?.name!}
         description={service?.description!}
      />
      <CustomSection 
         textColor="black" bgColor="#fff"
         customSectionConfig={{
            title: undefined,
            titleSize: "l", type: "version-1", align: "left"
         }}
      >
         <div className="text-m full bold-700 mb-2">{service?.name} Images</div>
         <ImageGallery
            images={service?.images!}
         />
      </CustomSection>
      <Footer />  
   </>)
}
