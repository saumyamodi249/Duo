export interface NavItem {
  label: string;
  href?: string;
  hasDropdown?: boolean;
}

export interface HeaderProps {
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
