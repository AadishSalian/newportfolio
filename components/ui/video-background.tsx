"use client";

export function VideoBackground() {
  return (
    <div className="absolute inset-0 w-full h-full bg-[#000000] overflow-hidden pointer-events-none">
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="https://res.cloudinary.com/dfonotyfb/video/upload/v1775585556/dds3_1_rqhg7x.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
