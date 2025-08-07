// import { Blog } from "@/component/blog";
import { StaticImport } from "next/dist/shared/lib/get-img-props";
import { headers } from "next/headers";
import { StaticImageData } from "next/image";

export interface ButtonProps {
  className?: string;
  text?: string;
  to?: string;
  btn?: string;
  link?: string;
  links?: string;
  children?: React.ReactNode;
  [key: string]: any;
}

export interface HeaderProps {
  className?: string;
  text?: string;
  headerText?: React.ReactNode;
  btn1?: string;
  img?: string;
  btn2?: string;
}

export type CarouselImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

export type GoalsProps = {
  text: string;
  header: string;
  img?: string;
  buttonVariant?: string;
  buttonText?: string;
};

export type HeaderTextProps = {
  text1: string;
  text2: string;
  header?: string;
};

export interface TextProps {
  text?: string;
  name?: string;
  className?: string;
}

export interface BlogProps {
  text?: string;
  name?: string;
  link?: string;
  title?: string;
  date?: string;
  img?: string | StaticImport | HTMLImageElement;
}
