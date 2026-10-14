import React from "react";
import { cn } from "@/lib/utils/cn";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}

export const Container: React.FC<ContainerProps> = ({
  children,
  className,
  as: Component = "div",
  ...props
}) => {
  return (
    <Component
      className={cn("mx-auto w-full max-w-site px-5 sm:px-8 md:px-12 lg:px-16", className)}
      {...props}
    >
      {children}
    </Component>
  );
};
