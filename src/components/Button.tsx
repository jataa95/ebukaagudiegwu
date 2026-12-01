import type { ReactNode } from "react";
import { Arrow } from "./Icons";

type Props = {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "ink" | "ghost";
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  external?: boolean;
};

/**
 * Square-cornered button with a hard, offset "print" shadow. On hover it presses
 * into the shadow and the arrow slides out and back in.
 */
export function Button({ href, children, variant = "primary", onClick, type = "button", className = "", external }: Props) {
  const cls = `btn btn--${variant} ${className}`;
  const inner = (
    <>
      <span className="btn__label">{children}</span>
      <span className="btn__arrow" aria-hidden>
        <Arrow size={16} />
        <Arrow size={16} />
      </span>
    </>
  );
  if (href) {
    return (
      <a className={cls} href={href} onClick={onClick} {...(external ? { target: "_blank", rel: "noopener" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <button className={cls} type={type} onClick={onClick}>
      {inner}
    </button>
  );
}
