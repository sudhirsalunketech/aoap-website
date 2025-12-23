import Link, { type LinkProps } from "next/link";
import React from "react";

type AnchorPropsWithoutHref = Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  "href"
>;

interface ReadMoreLinkProps extends AnchorPropsWithoutHref {
  href?: LinkProps["href"];
  label?: string;
  iconSrc?: string;

  className?: string;
  labelClassName?: string;
  arrowWrapperClassName?: string;
  arrowClassName?: string;
  openInNewTab?: boolean;
}

const ReadMoreLink: React.FC<ReadMoreLinkProps> = ({
  href = "#",
  label = "Read More",
  iconSrc = "/icons/arrow_forward.svg",

  className = "",
  labelClassName = "",
  arrowWrapperClassName = "",
  arrowClassName = "",

  openInNewTab,
  ...anchorProps
}) => {
  const hrefStr = typeof href === "string" ? href : "";
  const isExternal = /^(https?:|mailto:|tel:)/.test(hrefStr);

  const shouldOpenNewTab = openInNewTab ?? isExternal;

  return (
    <Link
      href={href}
      target={shouldOpenNewTab ? "_blank" : undefined}
      rel={shouldOpenNewTab ? "noopener noreferrer" : undefined}
      className={`group flex items-center gap-2 text-xs text-[var(--brand-orange-cta)] ${className}`}
      {...anchorProps}
    >
      <span
        className={`group-hover:underline underline-offset-4 transition-all duration-300 ${labelClassName}`}
      >
        {label}
      </span>

      <span
        className={`relative w-6 h-6 overflow-hidden border border-[var(--brand-orange)] rounded-full flex items-center justify-center ${arrowWrapperClassName}`}
        aria-hidden="true"
      >
        <img
          src={iconSrc}
          alt=""
          width={10}
          height={10}
          loading="lazy"
          aria-hidden="true"
          className={`absolute transition-all duration-300 group-hover:translate-x-6 group-hover:opacity-0 ${arrowClassName}`}
        />

        <img
          src={iconSrc}
          alt=""
          width={10}
          height={10}
          loading="lazy"
          aria-hidden="true"
          className={`absolute -translate-x-6 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 ${arrowClassName}`}
        />
      </span>
    </Link>
  );
};

export default React.memo(ReadMoreLink);
