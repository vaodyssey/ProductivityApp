import CapsuleRepository from "@/repository/capsule-repository";
import CompletionLogRepository from "@/repository/completion-log-repository";
import {
  getNextRefreshDate,
  refreshWeeklyCompletionLogs,
} from "@/services/capsule-service";
import {
  mmkvNextRefreshDate,
  mmkvSetNextRefreshDate,
} from "@/services/mmkv-refresh-date";
import { WeekOffsetEnum } from "@/types/date";
import { getWeekOffset, toDateString } from "@/utils/date";

import { useEffect } from "react";

interface UseRefreshWeeklyCompletionLogsProps {
  capsuleRepository: CapsuleRepository;
  completionLogRepository: CompletionLogRepository;
}

export const useRefreshWeeklyCompletionLogs = ({
  capsuleRepository,
  completionLogRepository,
}: UseRefreshWeeklyCompletionLogsProps) => {
  const handle = async () => {
    const currentNextRefreshDate = mmkvNextRefreshDate();
    const newNextRefreshDate = toDateString(getNextRefreshDate());
    if (!currentNextRefreshDate) {
      mmkvSetNextRefreshDate(newNextRefreshDate);
      return;
    }
    const weekOffset = getWeekOffset(currentNextRefreshDate);
    if (weekOffset === WeekOffsetEnum.NEXT_WEEK) return;

    const currentDate = new Date().toISOString().split("T")[0];
    if (currentDate < currentNextRefreshDate) return;

    const capsules = await capsuleRepository.getAll();
    if (!capsules || capsules.length === 0) return;
    for (const capsule of capsules) {
      await refreshWeeklyCompletionLogs({ completionLogRepository, capsule });
    }
    mmkvSetNextRefreshDate(newNextRefreshDate);
  };

  useEffect(() => {
    handle();
  }, []);
};
