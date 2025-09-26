import { useEffect, useState } from "react";

const ImageComponent = ({ src, width, height, className }) => {
  const [currentSrc, setCurrentSrc] = useState(
    `https://placehold.co/${width}x${height}?text=Loading`,
  );

  useEffect(() => {
    if (src) {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        setCurrentSrc(src);
      };

      return;
    }
    setCurrentSrc(`https://placehold.co/${width}x${height}?text=No Image`);
  }, [src, width, height]);

  return (
    <img
      className={currentSrc == src || !src ? className : `${className} blur-sm`}
      src={currentSrc}
      width={width}
      height={height}
    />
  );
};
export default ImageComponent;
