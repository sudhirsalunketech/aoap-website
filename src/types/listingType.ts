export type ShareTarget = {
  label: string;
  icon?: string;
  inlineIcon?: React.ReactNode;
  href?: (url: string, title: string) => string;
  onClick?: (url: string, title: string) => void;
};
