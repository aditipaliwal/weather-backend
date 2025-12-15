import {
  AlertTriangle,
  Cloud,
  CloudDrizzle,
  CloudSun,
  Droplets,
  Flame,
  Gauge,
  ShieldCheck,
  Skull,
  Snowflake,
  Sun,
  Sunrise,
  Sunset,
  Wind
} from "lucide-react";
import { cn } from "@/lib/utils";

type IconSize = "lg" | "md" | "sm";

const sizeMap: Record<IconSize, string> = {
  lg: "h-12 w-12",
  md: "h-9 w-9",
  sm: "h-6 w-6"
};

function iconWrap(className?: string) {
  return cn("rounded-2xl p-3 text-white shadow-lg", className);
}

export function TemperatureIcon({ value, size = "lg" }: { value: number; size?: IconSize }) {
  if (value <= 0) {
    return (
      <div className={iconWrap("bg-gradient-to-br from-sky-500 to-blue-700")}>
        <Snowflake className={sizeMap[size]} />
      </div>
    );
  }
  if (value < 18) {
    return (
      <div className={iconWrap("bg-gradient-to-br from-amber-200 to-amber-500 text-amber-900")}>
        <CloudSun className={sizeMap[size]} />
      </div>
    );
  }
  if (value < 30) {
    return (
      <div className={iconWrap("bg-gradient-to-br from-orange-400 to-rose-500")}>
        <Sun className={sizeMap[size]} />
      </div>
    );
  }
  return (
    <div className={iconWrap("bg-gradient-to-br from-rose-600 to-amber-600")}>
      <Flame className={sizeMap[size]} />
    </div>
  );
}

export function AqiIcon({ value, size = "md" }: { value: number; size?: IconSize }) {
  if (value <= 50) {
    return (
      <div className={iconWrap("bg-gradient-to-br from-emerald-400 to-teal-500")}>
        <ShieldCheck className={sizeMap[size]} />
      </div>
    );
  }
  if (value <= 100) {
    return (
      <div className={iconWrap("bg-gradient-to-br from-amber-300 to-amber-500 text-amber-900")}>
        <Gauge className={sizeMap[size]} />
      </div>
    );
  }
  if (value <= 200) {
    return (
      <div className={iconWrap("bg-gradient-to-br from-orange-500 to-rose-500")}>
        <AlertTriangle className={sizeMap[size]} />
      </div>
    );
  }
  return (
    <div className={iconWrap("bg-gradient-to-br from-slate-900 to-slate-700")}>
      <Skull className={sizeMap[size]} />
    </div>
  );
}

export function HumidityIcon({ size = "md" }: { size?: IconSize }) {
  return (
    <div className={iconWrap("bg-gradient-to-br from-sky-500 to-indigo-500")}>
      <Droplets className={sizeMap[size]} />
    </div>
  );
}

export function WindIcon({ size = "md" }: { size?: IconSize }) {
  return (
    <div className={iconWrap("bg-gradient-to-br from-cyan-400 to-blue-500")}>
      <Wind className={sizeMap[size]} />
    </div>
  );
}

export function SkyIcon({ variant, size = "md" }: { variant: "sunrise" | "sunset" | "cloudy" | "drizzle"; size?: IconSize }) {
  const iconClass = sizeMap[size];
  switch (variant) {
    case "sunrise":
      return (
        <div className={iconWrap("bg-gradient-to-br from-amber-200 to-orange-400 text-amber-900")}>
          <Sunrise className={iconClass} />
        </div>
      );
    case "sunset":
      return (
        <div className={iconWrap("bg-gradient-to-br from-rose-400 to-purple-500")}>
          <Sunset className={iconClass} />
        </div>
      );
    case "drizzle":
      return (
        <div className={iconWrap("bg-gradient-to-br from-slate-500 to-slate-700")}>
          <CloudDrizzle className={iconClass} />
        </div>
      );
    default:
      return (
        <div className={iconWrap("bg-gradient-to-br from-blue-400 to-sky-500")}>
          <Cloud className={iconClass} />
        </div>
      );
  }
}
