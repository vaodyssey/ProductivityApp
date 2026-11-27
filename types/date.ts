export interface DayOfWeek {
  id: number;
  label: string;
}

export enum WeekOffsetEnum {
  THIS_WEEK = 0,
  NEXT_WEEK = 1,
  LAST_WEEK = -1,
}
