import Image, { type ImageProps } from "next/image";

import { cn } from "@/lib/utils";

export function ThemeAwareImage({
  className,
  ...props
}: Omit<ImageProps, "className"> & { className?: string }) {
  return (
    <Image
      {...props}
      className={cn("theme-aware-image", className)}
    />
  );
}
