import { CAPSULE_ID_PREFIX, COMPLETION_LOG_PREFIX } from "@/constants/database";
import { Capsule } from "@/models/capsule";
import { CompletionLog } from "@/models/completion-log";
import CapsuleRepository from "@/repository/capsule-repository";
import CompletionLogRepository from "@/repository/completion-log-repository";
import { bumpId } from "@/utils/database";
import {
  deserializeWeekdays,
  getStartOfWeek,
  getWeekDateTimes,
  serializeWeekdays,
  toDateString,
} from "@/utils/date";

interface CreateCapsuleProps {
  completionLogRepository: CompletionLogRepository;
  capsuleRepository: CapsuleRepository;
  capsule: Capsule;
  selectedDays: number[];
}

type RefreshWeeklyCompletionLogsType = Omit<
  CreateCapsuleProps,
  "selectedDays" | "capsuleRepository"
>;

interface RefreshWeeklyCompletionLogsProps extends RefreshWeeklyCompletionLogsType {}

interface CreateCompletionLogsProps {
  completionLogRepository: CompletionLogRepository;
  weekDates: string[];
  capsuleId: string;
}

export async function createCapsule({
  capsuleRepository,
  completionLogRepository,
  capsule,
  selectedDays,
}: CreateCapsuleProps) {
  const weekDates = getWeekDateTimes(selectedDays);
  const today = toDateString(new Date());
  const weekDatesFromCurrentDate = weekDates.filter((date) => date >= today);

  // e.g. ["2026-10-25", "2026-10-26", ..., "2026-10-31"]
  console.log("weekdates: ", weekDates);
  let latestCapsuleId = await capsuleRepository.getLatestId();
  if (!latestCapsuleId) latestCapsuleId = `${CAPSULE_ID_PREFIX}_0001`;
  else latestCapsuleId = bumpId(latestCapsuleId);

  await createCompletionLogs({
    completionLogRepository,
    capsuleId: latestCapsuleId,
    weekDates: weekDatesFromCurrentDate,
  });

  capsule.id = latestCapsuleId;
  capsule.selectedDays = serializeWeekdays(selectedDays);
  const nextRefreshDate = getNextRefreshDate();
  capsule.nextRefreshDate = toDateString(nextRefreshDate);
  await capsuleRepository.create(capsule);
}

export async function refreshWeeklyCompletionLogs({
  completionLogRepository,
  capsule,
}: RefreshWeeklyCompletionLogsProps) {
  const weekDays = deserializeWeekdays(capsule.selectedDays);
  const weekDates = getWeekDateTimes(weekDays);
  await createCompletionLogs({
    completionLogRepository,
    capsuleId: capsule.id,
    weekDates,
  });
}

export const getNextRefreshDate = () => {
  const today = new Date();
  const startOfWeek = getStartOfWeek(new Date(today));
  const startOfNextWeek = new Date(startOfWeek);
  startOfNextWeek.setDate(startOfWeek.getDate() + 7);
  return startOfNextWeek;
};

async function createCompletionLogs({
  completionLogRepository,
  capsuleId,
  weekDates,
}: CreateCompletionLogsProps) {
  let latestCompletionLogId = await completionLogRepository.getLatestId();

  if (!latestCompletionLogId)
    latestCompletionLogId = `${COMPLETION_LOG_PREFIX}_0001`;
  else latestCompletionLogId = bumpId(latestCompletionLogId);
  const completionLogs = weekDates.map((dateTime) => {
    const completionLog: CompletionLog = {
      id: latestCompletionLogId,
      dateTime,
      completed: false,
      capsuleId: capsuleId,
    } as CompletionLog;
    latestCompletionLogId = bumpId(latestCompletionLogId);
    return completionLog;
  });
  await completionLogRepository.bulkCreate(completionLogs);
}
