export interface IMenus {
  name: string;
  link: string;
  icon: React.ReactNode;
}

export interface IAdmin {
  name: string;
  email: string;
  password: string;
}

export interface CardProps {
  className?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}