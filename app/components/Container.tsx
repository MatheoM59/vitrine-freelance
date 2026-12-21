import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

/** Centre le contenu d'une section : 1160 px au plus, 24 px de marge sur les côtés. */
export default function Container({
  children,
  className = "",
}: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-page px-6 ${className}`.trim()}>
      {children}
    </div>
  );
}
