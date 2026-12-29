export interface HistoryImage {
  src: string;
  mobileSrc?: string;
  alt: string;
  width: number;
  height: number;
  mobileWidth?: number;
  mobileHeight?: number;
  className?: string;
  wrapperClassName?: string;
}

export interface HistoryItem {
  id: string;
  year: string;
  heading: string;
  paragraphs: string[];
  isLast?: boolean;
  desktopAlign?: "center" | "start";
  stackedImages?: {
    primary: HistoryImage;
    secondary: HistoryImage;
  };
  desktopRightImage?: HistoryImage;
  desktopBottomImage?: HistoryImage;
  mobileCollage?: HistoryImage[];
}
