import { useState } from "react";
import { Mountain } from "lucide-react";
export const EditorialImage = ({ src, alt, className = "", aspectClass = "aspect-[4/3]" }) => {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return (
      <div
        className={`${aspectClass} ${className} bg-catalog-sand/50 border border-catalog-pine/15 flex flex-col items-center justify-center p-6 text-center`}
      >
        <Mountain className="w-7 h-7 text-catalog-pine/60 mb-2" strokeWidth={1.5} />
        <p className="font-serif text-base text-catalog-pine">{alt}</p>
        <span className="text-xs text-catalog-moss mt-1">Kalaw Highland Archive</span>
      </div>
    );
  }
  return (
    <div className={`${aspectClass} overflow-hidden bg-catalog-sand/30 ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
};
