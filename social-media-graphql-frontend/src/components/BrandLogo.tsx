import { FC } from "react";

interface Prop {
  type?: "light" | "dark";
}

const BrandLogo: FC<Prop> = ({ type = "dark" }) => {
  const textColorClass =
    type === "dark" ? "text-foreground" : "text-primary-foreground";
  const badgeClass =
    type === "dark"
      ? "bg-primary text-primary-foreground"
      : "bg-white/20 text-white";

  return (
    <div className="inline-flex items-center gap-2">
      <span
        className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-sm font-bold ${badgeClass}`}
      >
        D
      </span>
      <span className={`text-base font-semibold tracking-tight md:text-lg ${textColorClass}`}>
        DevConnect
      </span>
    </div>
  );
};

export default BrandLogo;
