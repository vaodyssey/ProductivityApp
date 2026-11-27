import CapsuleRepository from "@/repository/capsule-repository";
import CompletionLogRepository from "@/repository/completion-log-repository";
import {
    getNextRefreshDate,
    refreshWeeklyCompletionLogs,
} from "@/services/capsule-service";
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
    const capsules = await capsuleRepository.getAll();
    if (!capsules || capsules.length === 0) return;
    for (const capsule of capsules) {
      const weekOffset = getWeekOffset(capsule.nextRefreshDate);
      if (weekOffset !== WeekOffsetEnum.THIS_WEEK) continue;
      refreshWeeklyCompletionLogs({ completionLogRepository, capsule });
      capsule.nextRefreshDate = toDateString(getNextRefreshDate());
      await capsuleRepository.update(capsule);
    }
  };
  useEffect(() => {
    handle();
  }, []);
};
