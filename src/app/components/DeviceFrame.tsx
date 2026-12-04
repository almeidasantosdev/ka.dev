import type { CSSProperties, ReactNode } from "react";

type BrowserFrameProps = {
  src?: string;
  alt?: string;
  url?: string;
  className?: string;
  screenClassName?: string;
  style?: CSSProperties;
  children?: ReactNode;
  imgClassName?: string;
};

export function BrowserFrame({
  src,
  alt = "",
  url = "almeida santos / preview",
  className = "",
  screenClassName = "",
  style,
  children,
  imgClassName = "",
}: BrowserFrameProps) {
  return (
    <div className={`ka-browser ${className}`} style={style}>
      <div className="ka-browser-bar" aria-hidden>
        <span className="ka-browser-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="ka-browser-url">{url}</span>
      </div>
      <div className={`ka-browser-screen ${src ? "" : "ka-browser-screen--content"} ${screenClassName}`}>
        {src && (
          <img src={src} alt={alt} className={`ka-browser-img ${imgClassName}`} loading="lazy" />
        )}
        {children}
      </div>
    </div>
  );
}

type PhoneFrameProps = {
  src?: string;
  alt?: string;
  className?: string;
  screenClassName?: string;
  style?: CSSProperties;
  imgClassName?: string;
  children?: ReactNode;
};

export function PhoneFrame({
  src,
  alt = "",
  className = "",
  screenClassName = "",
  style,
  imgClassName = "",
  children,
}: PhoneFrameProps) {
  return (
    <div className={`ka-phone ${className}`} style={style}>
      <div className="ka-phone-bezel">
        <span className="ka-phone-island" aria-hidden />
        <div className={`ka-phone-screen ${src ? "" : "ka-phone-screen--content"} ${screenClassName}`}>
          {src && (
            <img src={src} alt={alt} className={`ka-phone-img ${imgClassName}`} loading="lazy" />
          )}
          {children}
        </div>
      </div>
    </div>
  );
}
