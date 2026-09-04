import type { Job, StaffMember, Technician } from "./types";

export function findPerson(id: string | null, techs: Technician[], staff: StaffMember[]) {
  if (!id) return null;
  return techs.find((t) => t.id === id) ?? staff.find((s) => s.id === id) ?? null;
}

/** Maps a job id to the id of the job it overlaps with, for jobs sharing a technician and day. */
export function getConflicts(jobs: Job[]): Record<string, string> {
  const set: Record<string, string> = {};
  const byTechDay: Record<string, Job[]> = {};
  jobs
    .filter((j) => j.tech && j.start != null)
    .forEach((j) => {
      const key = `${j.tech}:${j.day}`;
      (byTechDay[key] ??= []).push(j);
    });
  Object.values(byTechDay).forEach((list) => {
    list.sort((a, b) => (a.start ?? 0) - (b.start ?? 0));
    for (let i = 1; i < list.length; i++) {
      const prev = list[i - 1];
      const cur = list[i];
      if ((cur.start ?? 0) < (prev.start ?? 0) + prev.dur) {
        set[prev.id] = cur.id;
        set[cur.id] = prev.id;
      }
    }
  });
  return set;
}

export function visibleJobs(jobs: Job[], filterTech: string, filterService: string): Job[] {
  return jobs.filter(
    (j) =>
      j.tech &&
      (filterTech === "all" || j.tech === filterTech) &&
      (filterService === "all" || j.svc === filterService)
  );
}

/** Next free numeric suffix across a set of ids (e.g. "JOB-2419" -> 2420), for seeding a monotonic counter. */
export function nextSeq(ids: string[]): number {
  let max = 0;
  for (const id of ids) {
    const n = Number(id.replace(/\D/g, ""));
    if (!Number.isNaN(n) && n > max) max = n;
  }
  return max + 1;
}
