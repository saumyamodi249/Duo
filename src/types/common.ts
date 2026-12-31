import type { BestSellerRing } from "@/types/home";

export interface NavItem {
  label: string;
  href?: string;
  hasDropdown?: boolean;
}

export interface HeaderProps {
  variant?: "dark" | "light";
}

export interface SearchBarProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface MoblieMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface CollectionMenuLinkItem {
  label: string;
  href: string;
  isActive: boolean;
}

export interface MobileCollectionsMenuProps {
  items: CollectionMenuLinkItem[];
  onBack: () => void;
  onSelect: () => void;
}

export interface FooterItem {
  label: string;
  href?: string;
  underline?: boolean;
}

export interface FooterColumn {
  title: string;
  items: FooterItem[];
}

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectMenuProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
  menuClassName?: string;
  direction?: "up" | "down";
}

export interface CollectionItem {
  id: string;
  name: string;
  image: string;
}

export interface PageHeroProps {
  backgroundClassName: string;
  contentClassName?: string;
  title: React.ReactNode;
  description: React.ReactNode;
}

export interface OurCollectionProps {
  onClose?: () => void;
  disableCurtain?: boolean;
}

export interface CollectionHeroSectionProps {
  initialSlug?: string;
  initialImage?: string;
  activeIndex?: number;
  activeItem?: CollectionItem;
  onPrev?: () => void;
  onNext?: () => void;
  onSelect?: (index: number) => void;
  onClose?: () => void;
}

export interface CollectionCircleProps {
  activeIndex: number;
  activeItem: CollectionItem;
  onSelect: (index: number) => void;
}

export interface RingCardProps {
  name: string;
  price: string;
  image: string;
  buttonLabel?: string;
  buttonIcon?: React.ReactNode;
  className?: string;
}

export interface ViewCollectionPageProps {
  collectionSlug: string;
}

export interface ViewCollectionTitleProps {
  titleName: string;
  isAllSelected: boolean;
}

export interface AllRingsCardProps {
  rings: BestSellerRing[];
  mobileRings: BestSellerRing[];
  selectedIndex: number;
  onSelectFilter: (index: number) => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPrevPage: () => void;
  onNextPage: () => void;
}

export interface ClientTestimonial {
  id: string;
  quote: string;
  name: string;
  city: string;
  initials: string;
  avatar?: string;
}

export interface CollectionListProps {
  collectionSlug?: string;
  activeItem: CollectionItem;
  onPrev: () => void;
  onNext: () => void;
  onClose?: () => void;
}

export interface SalesShopItem {
  id: string;
  name: string;
  address: string;
  image: string;
}

export interface ScrollProgressBarProps {
  indicatorRef: React.RefObject<HTMLDivElement | null>;
  onBarClick: (e: React.MouseEvent<HTMLDivElement>) => void;
  trackClassName?: string;
  indicatorClassName?: string;
  className?: string;
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPrevPage: () => void;
  onNextPage: () => void;
  className?: string;
}

export interface CollectionImageProps {
  src: string;
  alt: string;
}
