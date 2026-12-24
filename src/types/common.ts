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

export interface FooterColumn {
  title: string;
  items: string[];
}
