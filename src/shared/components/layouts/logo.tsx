import Link from "next/link";
import { cn } from "@/shared/lib/utils";

interface LogoProps {
  className?: string;
  textClassName?: string;
  href?: string;
  showText?: boolean;
}

export function Logo({
  className,
  textClassName,
  href = "/",
  showText = true,
}: LogoProps) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-2 font-semibold tracking-tight",
        className,
      )}
    >
      {showText && (
        <span className={cn("truncate", textClassName)}>QuickStart</span>
      )}
    </Link>
  );
}
