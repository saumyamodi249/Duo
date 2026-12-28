export interface NavItem {
  label: string;
  href?: string;
  hasDropdown?: boolean;
}

export interface HeaderProps {
  variant?: "dark" | "light";
  language?: string;
  isCollectionsOpen?: boolean;
  isMobileMenuOpen?: boolean;
  onToggleCollections?: () => void;
  onToggleMobileMenu?: () => void;
  onCycleLanguage?: () => void;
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

export interface CollectionHeroSectionProps {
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
  rings: {
    id: string;
    name: string;
    price: string;
    image: string;
  }[];
  selectedIndex: number;
  onSelectFilter: (index: number) => void;
}

export interface ClientTestimonial {
  id: string;
  quote: string;
  name: string;
  city: string;
  initials: string;
}

export interface CollectionListProps {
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
