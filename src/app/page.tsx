import AboutWidget from "@/components/about-widget";
import GalleryWidget from "@/components/gallery-widget";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e1e1e] to-[#2d2d2d] flex items-center justify-center p-4 lg:p-8">
      {/* Outer container matching reference design */}
      <div className="w-full max-w-[1440px] bg-[#27292D] rounded-[27px] p-6 lg:p-12 shadow-[0px_4px_24px_0px_#00000040]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
          {/* Left Half - Empty Container */}
          <div className="bg-[#363C43] rounded-[18.89px] h-full min-h-[590px] shadow-[5.67px_5.67px_3.78px_0px_#00000066]">
            {/* Empty container as per requirements */}
          </div>

          {/* Right Half - Interactive Widgets */}
          <div className="flex flex-col gap-6 h-full">
            <AboutWidget />
            {/* <div className="h-[4px] bg-gradient-to-r from-transparent via-[#282828] to-transparent rounded-full shadow-[0px_4px_4px_0px_#00000054]" /> */}
            <GalleryWidget />
            
          </div>
        </div><div className="h-[4px] bg-gradient-to-r from-transparent via-[#282828] to-transparent rounded-full shadow-[0px_4px_4px_0px_#00000054]" />
      </div>
    </div>
  );
}
