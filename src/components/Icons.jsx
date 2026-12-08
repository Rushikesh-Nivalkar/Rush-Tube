// Line icons, 24px grid, drawn with currentColor.
const Svg = ({ children, ...p }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    {children}
  </svg>
);

export const SearchIcon = () => <Svg><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></Svg>;
export const BackIcon = () => <Svg><path d="M15 5l-7 7 7 7" /></Svg>;
export const CloseIcon = () => <Svg><path d="M6 6l12 12M18 6 6 18" /></Svg>;
export const UserIcon = () => <Svg><circle cx="12" cy="8.5" r="3.5" /><path d="M5 19.5c1.3-3.3 4-5 7-5s5.7 1.7 7 5" /></Svg>;
export const HomeIcon = () => <Svg><path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z" /></Svg>;
export const SubsIcon = () => <Svg><rect x="3.5" y="7.5" width="17" height="12" rx="2.5" /><path d="M6.5 4.5h11M10.5 11v5l4-2.5z" /></Svg>;
export const LibraryIcon = () => <Svg><rect x="3.5" y="4.5" width="13" height="10" rx="2" /><path d="M8 18.5h12.5V8.5M9 7.5v4l3-2z" /></Svg>;
export const ShortsIcon = () => <Svg><path d="M14.5 3.5 8 6.6a3.6 3.6 0 0 0 0 6.5l.7.3-.7.4a3.6 3.6 0 0 0 0 6.5l1.5.6 6.5-3.1a3.6 3.6 0 0 0 0-6.5l-.7-.3.7-.4a3.6 3.6 0 0 0 0-6.5z" /><path d="m11 10 3 2-3 2z" /></Svg>;
export const CheckIcon = () => <Svg><path d="m5 12.5 4.5 4.5L19 7.5" /></Svg>;
export const ChevronDownIcon = () => <Svg><path d="m6 9.5 6 6 6-6" /></Svg>;
export const ChevronRightIcon = () => <Svg><path d="m9.5 6 6 6-6 6" /></Svg>;
