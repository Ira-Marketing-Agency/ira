import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ArrowForward } from "./icons";

export type ActionVariant = "forest" | "ivory" | "outline" | "outline-ivory";
export type ActionSize = "md" | "lg";

const base =
  "group/btn relative inline-flex select-none items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-semibold transition-[background-color,border-color,color,transform] duration-500 ease-out-expo active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ActionVariant, string> = {
  forest: "bg-forest text-ivory hover:bg-forest-2",
  ivory: "bg-ivory text-forest hover:bg-brass-light",
  outline: "border border-forest/25 text-forest hover:border-forest hover:bg-forest hover:text-ivory",
  "outline-ivory": "border border-ivory/25 text-ivory hover:border-ivory hover:bg-ivory hover:text-forest",
};

const sizes: Record<ActionSize, string> = {
  md: "h-11 px-5 text-[0.86rem] fa:text-[0.95rem] lg:h-12 lg:px-6",
  lg: "h-13 px-6 text-[0.95rem] fa:text-[1.02rem] lg:h-14 lg:px-8",
};

interface ActionContentProps {
  children: ReactNode;
  variant?: ActionVariant;
  size?: ActionSize;
  trailing?: boolean;
  leading?: ReactNode;
  className?: string;
}

function actionClasses({ variant = "forest", size = "md", className }: ActionContentProps) {
  return cn(base, variants[variant], sizes[size], className);
}

function ActionContent({ children, trailing = true, leading }: Pick<ActionContentProps, "children" | "trailing" | "leading">) {
  return (
    <>
      {leading}
      <span className="relative">{children}</span>
      {trailing ? <ArrowForward className="btn-arrow" /> : null}
    </>
  );
}

type ActionLinkProps = ActionContentProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    href: string;
    external?: boolean;
  };

export function ActionLink({
  children,
  variant,
  size,
  trailing = true,
  leading,
  className,
  href,
  external = false,
  ...rest
}: ActionLinkProps) {
  const classes = actionClasses({ children, variant, size, trailing, leading, className });

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        <ActionContent trailing={trailing} leading={leading}>
          {children}
        </ActionContent>
      </a>
    );
  }

  if (href.startsWith("#")) {
    return (
      <a href={href} className={classes} {...rest}>
        <ActionContent trailing={trailing} leading={leading}>
          {children}
        </ActionContent>
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      <ActionContent trailing={trailing} leading={leading}>
        {children}
      </ActionContent>
    </Link>
  );
}

type ActionButtonProps = ActionContentProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export function ActionButton({
  children,
  variant,
  size,
  trailing = true,
  leading,
  className,
  type = "button",
  ...rest
}: ActionButtonProps) {
  return (
    <button type={type} className={actionClasses({ children, variant, size, trailing, leading, className })} {...rest}>
      <ActionContent trailing={trailing} leading={leading}>
        {children}
      </ActionContent>
    </button>
  );
}
