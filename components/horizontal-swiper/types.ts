import { ViewStyle } from "react-native";

type HorizontalSwiperBaseProps = {
  pages: Page[];
  style: ViewStyle;
};
type Page = { key: string; component: React.ReactNode };
type PaginationLabel = { key: string; text: string };

type PaginationProps =
  | {
      usePagination: boolean;
      paginationLabels: PaginationLabel[];
    }
  | {
      usePagination?: never;
      paginationLabels?: never;
    };
export type HorizontalSwiperProps = HorizontalSwiperBaseProps & PaginationProps;
