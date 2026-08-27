/* eslint-disable react-refresh/only-export-components */
import React from "react";

// Standard icon properties wrapper
const BaseIcon = ({ children, size = 20, className = "", color = "currentColor", ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`svg-icon ${className}`}
    {...props}
  >
    {children}
  </svg>
);

// Actions & UI Controls
export const MapPinIcon = (props) => (
  <BaseIcon {...props}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </BaseIcon>
);

export const SearchIcon = (props) => (
  <BaseIcon {...props}>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </BaseIcon>
);

export const HeartIcon = ({ filled, ...props }) => (
  <BaseIcon fill={filled ? "currentColor" : "none"} {...props}>
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </BaseIcon>
);

export const GearIcon = (props) => (
  <BaseIcon {...props}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </BaseIcon>
);

export const LogoutIcon = (props) => (
  <BaseIcon {...props}>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </BaseIcon>
);

export const ChartIcon = (props) => (
  <BaseIcon {...props}>
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </BaseIcon>
);

export const StoreIcon = (props) => (
  <BaseIcon {...props}>
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </BaseIcon>
);

export const MoneyIcon = (props) => (
  <BaseIcon {...props}>
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </BaseIcon>
);

export const PackageIcon = (props) => (
  <BaseIcon {...props}>
    <line x1="16.5" y1="9.4" x2="7.5" y2="4.21" />
    <polygon points="12 22.08 12 12 3 7.44 3 17.52 12 22.08" />
    <polygon points="12 22.08 12 12 21 7.44 21 17.52 12 22.08" />
    <polygon points="12 12 3 7.44 12 2.88 21 7.44 12 12" />
  </BaseIcon>
);

export const UserIcon = (props) => (
  <BaseIcon {...props}>
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </BaseIcon>
);

export const BellIcon = (props) => (
  <BaseIcon {...props}>
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9z" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </BaseIcon>
);

export const CameraIcon = (props) => (
  <BaseIcon {...props}>
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
    <circle cx="12" cy="13" r="4" />
  </BaseIcon>
);

export const HourglassIcon = (props) => (
  <BaseIcon {...props}>
    <path d="M5 2h14" />
    <path d="M5 22h14" />
    <path d="M19 2v6a7 7 0 0 1-3.5 6L12 17l-3.5-3A7 7 0 0 1 5 8V2" />
  </BaseIcon>
);

export const ShieldIcon = (props) => (
  <BaseIcon {...props}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </BaseIcon>
);

export const EnvelopeIcon = (props) => (
  <BaseIcon {...props}>
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </BaseIcon>
);

export const ClockIcon = (props) => (
  <BaseIcon {...props}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </BaseIcon>
);

export const InfoIcon = (props) => (
  <BaseIcon {...props}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </BaseIcon>
);

export const AlertTriangleIcon = (props) => (
  <BaseIcon {...props}>
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </BaseIcon>
);

export const PlusIcon = (props) => (
  <BaseIcon {...props}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </BaseIcon>
);

export const PhoneIcon = (props) => (
  <BaseIcon {...props}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </BaseIcon>
);

export const TrashIcon = (props) => (
  <BaseIcon {...props}>
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <line x1="10" y1="11" x2="10" y2="17" />
    <line x1="14" y1="11" x2="14" y2="17" />
  </BaseIcon>
);

// About Philosophy & Values Icons
export const LeafIcon = (props) => (
  <BaseIcon {...props}>
    <path d="M2 22c0-5.5 4.5-10 10-10h10v10c0-5.5-4.5-10-10-10S2 16.5 2 22z" />
    <path d="M12 12L22 2" />
  </BaseIcon>
);

export const BeakerIcon = (props) => (
  <BaseIcon {...props}>
    <path d="M6 3h12" />
    <path d="M9 3v14a3 3 0 0 0 6 0V3" />
    <path d="M6 10h12" />
  </BaseIcon>
);

export const BanIcon = (props) => (
  <BaseIcon {...props}>
    <circle cx="12" cy="12" r="10" />
    <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
  </BaseIcon>
);

export const DnaIcon = (props) => (
  <BaseIcon {...props}>
    <path d="M4.5 10.5C4.5 5 12 3 12 3s7.5 2 7.5 7.5S12 21 12 21s-7.5-5-7.5-10.5z" />
    <line x1="12" y1="3" x2="12" y2="21" />
    <line x1="7.5" y1="8" x2="16.5" y2="8" />
    <line x1="6" y1="13" x2="18" y2="13" />
  </BaseIcon>
);

export const BriefcaseIcon = (props) => (
  <BaseIcon {...props}>
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </BaseIcon>
);

// E-commerce Categories
export const MobilesIcon = (props) => (
  <BaseIcon {...props}>
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
    <line x1="12" y1="18" x2="12.01" y2="18" />
  </BaseIcon>
);

export const CarsIcon = (props) => (
  <BaseIcon {...props}>
    <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 1 12.5V16c0 .6.4 1 1 1h2" />
    <circle cx="7" cy="17" r="2" />
    <circle cx="17" cy="17" r="2" />
  </BaseIcon>
);

export const BikesIcon = (props) => (
  <BaseIcon {...props}>
    <circle cx="5" cy="18" r="3" />
    <circle cx="19" cy="18" r="3" />
    <path d="M12 15h3l2-5h-5z M8 12l2-4h3" />
  </BaseIcon>
);

export const ElectronicsIcon = (props) => (
  <BaseIcon {...props}>
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
    <line x1="2" y1="20" x2="22" y2="20" />
    <line x1="12" y1="17" x2="12" y2="20" />
  </BaseIcon>
);

export const FurnitureIcon = (props) => (
  <BaseIcon {...props}>
    <path d="M20 18v-2a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v2" />
    <path d="M2 10V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4" />
    <line x1="2" y1="10" x2="22" y2="10" />
    <line x1="6" y1="14" x2="6" y2="18" />
    <line x1="18" y1="14" x2="18" y2="18" />
  </BaseIcon>
);

export const FashionIcon = (props) => (
  <BaseIcon {...props}>
    <path d="M20.38 3.46L16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2L3.62 3.46A2 2 0 0 0 1 5.34V12a2 2 0 0 0 2 2h2v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6h2a2 2 0 0 0 2-2V5.34a2 2 0 0 0-2.62-1.88z" />
  </BaseIcon>
);

export const BooksIcon = (props) => (
  <BaseIcon {...props}>
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20" />
    <path d="M4 19.5V3.5A2.5 2.5 0 0 1 6.5 1" />
  </BaseIcon>
);

export const PetsIcon = (props) => (
  <BaseIcon {...props}>
    <path d="M12 10c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
    <circle cx="7" cy="12.5" r="1.5" />
    <circle cx="17" cy="12.5" r="1.5" />
    <path d="M12 19c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z" />
  </BaseIcon>
);

export const CheckCircleIcon = (props) => (
  <BaseIcon {...props}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </BaseIcon>
);

export const CloseIcon = (props) => (
  <BaseIcon {...props}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </BaseIcon>
);

export const LockIcon = (props) => (
  <BaseIcon {...props}>
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </BaseIcon>
);

// Map categories to Svg Components dynamically
export const getCategorySvg = (category = "", size = 20, className = "") => {
  const name = category.toLowerCase();
  if (name.includes("mobile")) return <MobilesIcon size={size} className={className} />;
  if (name.includes("car")) return <CarsIcon size={size} className={className} />;
  if (name.includes("bike") || name.includes("motorcycle")) return <BikesIcon size={size} className={className} />;
  if (name.includes("electronic") || name.includes("laptop") || name.includes("computer")) return <ElectronicsIcon size={size} className={className} />;
  if (name.includes("furniture") || name.includes("sofa") || name.includes("chair")) return <FurnitureIcon size={size} className={className} />;
  if (name.includes("fashion") || name.includes("clothing") || name.includes("shirt")) return <FashionIcon size={size} className={className} />;
  if (name.includes("book")) return <BooksIcon size={size} className={className} />;
  if (name.includes("pet") || name.includes("dog") || name.includes("cat")) return <PetsIcon size={size} className={className} />;
  return <PackageIcon size={size} className={className} />;
};
