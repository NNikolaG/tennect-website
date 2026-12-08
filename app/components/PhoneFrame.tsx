import type { ReactNode } from "react";

export function PhoneFrame({ children, className }: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className ? `phone-frame ${className}` : "phone-frame"} data-phone-model="iphone">
      {children}
    </div>
  );
}
