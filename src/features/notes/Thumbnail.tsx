import { useState } from 'react';
import style from './Thumbnail.module.css';

export function Thumbnail({ url }: { url?: string }) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const showImage = url !== undefined && url !== failedUrl;

  if (!showImage) {
    return null;
  }

  return (
    <span className={style.box} aria-hidden="true">
      <img
        className={style.image}
        src={url}
        alt=""
        referrerPolicy="no-referrer"
        loading="lazy"
        decoding="async"
        onError={() => {
          setFailedUrl(url);
        }}
      />
    </span>
  );
}
