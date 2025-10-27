"use client";

import { useState, useRef, useEffect } from "react";
import { HelpCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function GalleryWidget() {
  const [images, setImages] = useState<string[]>([
    "/placeHolder.jpeg",
    "/placeHolder.jpeg",
    "/placeHolder.jpeg",
  ]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Load images from localStorage on mount
  useEffect(() => {
    const savedImages = localStorage.getItem("galleryImages");
    if (savedImages) {
      try {
        const parsedImages = JSON.parse(savedImages);
        if (parsedImages.length > 0) {
          setImages(parsedImages);
        }
      } catch (error) {
        console.error("Error loading images from localStorage:", error);
      }
    }
  }, []);

  // Save images to localStorage whenever they change
  useEffect(() => {
    if (images.length > 0 && images[0] !== "/placeHolder.jpeg") {
      localStorage.setItem("galleryImages", JSON.stringify(images));
    }
  }, [images]);

  // Handle adding new images
  const handleAddImage = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const fileReaders: Promise<string>[] = [];
      
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        const promise = new Promise<string>((resolve) => {
          reader.onloadend = () => {
            resolve(reader.result as string);
          };
          reader.readAsDataURL(file);
        });
        fileReaders.push(promise);
      });

      Promise.all(fileReaders).then(newImageUrls => {
        setImages(prev => {
          // Remove placeholder images if they exist
          const filteredPrev = prev.filter(img => img !== "/placeHolder.jpeg");
          return [...filteredPrev, ...newImageUrls];
        });
      });
    }
  };

  // Handle scrolling
  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 200;
      const newScrollPosition = 
        direction === "left" 
          ? scrollContainerRef.current.scrollLeft - scrollAmount
          : scrollContainerRef.current.scrollLeft + scrollAmount;
      
      scrollContainerRef.current.scrollTo({
        left: newScrollPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="bg-[#363C43] rounded-[18.89px] p-6 shadow-[5.67px_5.67px_3.78px_0px_#00000066]">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="bg-[#171717] rounded-full p-2 w-10 h-10 flex items-center justify-center">
            <HelpCircle className="w-5 h-5 text-[#A3ADB2]" />
          </div>
          <h2 className="text-white text-xl font-medium">Gallery</h2>
        </div>

        <div className="flex items-center gap-4">
          {/* Add Image Button with black background */}
          <button
            onClick={handleAddImage}
            className="bg-[#000000] hover:bg-[#1a1a1a] text-white rounded-[104px] px-6 py-3 text-sm font-medium shadow-[0px_3.26px_3.26px_0px_#FFFFFF26_inset,_0px_0px_48.91px_0px_#FFFFFF0D_inset,_9px_10px_7.1px_0px_#00000066,-0.5px_-0.5px_6.9px_0px_#FFFFFF40] transition-all duration-300"
          >
            + ADD IMAGE
          </button>

          {/* Navigation Arrows */}
          <div className="flex gap-3">
            <button
              onClick={() => scroll("left")}
              className="bg-gradient-to-b from-[#303439] to-[#161718] hover:from-[#3a3e43] hover:to-[#1e2022] rounded-full w-11 h-11 flex items-center justify-center shadow-[4px_5px_30px_5px_#101213,-5px_-3px_30px_-10px_#96BEE7] transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5 text-[#6F787C]" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="bg-gradient-to-b from-[#303439] to-[#161718] hover:from-[#3a3e43] hover:to-[#1e2022] rounded-full w-11 h-11 flex items-center justify-center shadow-[4px_5px_30px_5px_#101213,-5px_-3px_30px_-10px_#96BEE7] transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5 text-[#6F787C]" />
            </button>
          </div>
        </div>
      </div>

      {/* Image Gallery */}
      <div 
        ref={scrollContainerRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {images.map((image, index) => (
          <div
            key={index}
            className="group relative flex-shrink-0 w-[190px] h-[179px] rounded-[24px] overflow-hidden bg-gradient-to-br from-[#4A4E54] to-[#2D3035] cursor-pointer transition-transform duration-500 ease-out"
            style={{
              perspective: "1000px",
              transformStyle: "preserve-3d",
              willChange: "transform",
            }}
            onMouseEnter={(e) => {
              const target = e.currentTarget;
              target.style.transform = "scale(1.5) rotateX(12deg) rotateY(-35deg)";
              target.style.zIndex = "10";
            }}
            onMouseLeave={(e) => {
              const target = e.currentTarget;
              target.style.transform = "scale(1) rotateX(0deg) rotateY(0deg)";
              target.style.zIndex = "1";
            }}
          >
            <Image
              src={image}
              alt={`Gallery image ${index + 1}`}
              width={190}
              height={179}
              className="w-full h-full object-cover transition-[filter] duration-500 grayscale group-hover:grayscale-0"
              style={{ willChange: "filter" }}
              unoptimized={image.startsWith("data:")}
            />
          </div>
        ))}
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
}
