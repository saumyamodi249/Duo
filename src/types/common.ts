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

export interface CollectionsOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface CollectionHeroSectionProps {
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
