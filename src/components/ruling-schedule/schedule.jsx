import { useEffect, useState } from "react";
import { can } from "../../data/userPermission";
import supabase from "../../lib/supabase";
import { useMember } from "../member-home-page/MemberContext";
import "./schedule.css";
import regular_member_NY from "../../data/all_members";
import { useLanguage } from "../context/LanguageContext";

const board_member = [
  "Ibrahima Sow",
  "Pathe (Somasagni)",
  "Hamady (Gman)",
  "Saliou Barry",
];

const random_name = (data) => {
  const index = Math.floor(Math.random() * data.length);
  return data.splice(index, 1)[0];
};

const create_groups = () => {
  const groups = board_member.map((name) => [name]);
  const regularMembers = [...regular_member_NY];

  if (groups.length === 0) {
    return groups;
  }

  while (regularMembers.length > 0) {
    for (const group of groups) {
      if (regularMembers.length === 0) {
        break;
      }

      group.push(random_name(regularMembers));
    }
  }

  return groups;
};

// Match saved groups to the current roster and current board-member list.
// keep the saved groups updated
// Imagine these situations:
// - You add a new person to regular_member_NY.
// - You remove a person from regular_member_NY.
// - You change the board-member list.
// - A saved schedule contains an old member who is no longer on the roster.
// This function tries to reconcile those changes.

const synchronizeGroupMembers = (groups) => {
  // Knows which names are board members
  const boardMembers = new Set(board_member);
  // Knows which names are currently on the regular roster
  const regularMembers = new Set(regular_member_NY);
  // Tracks which regular members have already been assigned
  const scheduledRegularMembers = new Set();
  // This creates a fresh group for every current board member.
  const synchronizedGroups = board_member.map((name) => [name]);
  const keepSavedGroupAssignments =
    groups.length === synchronizedGroups.length &&
    synchronizedGroups.every((_, index) =>
      groups[index].some(
        (name) => regularMembers.has(name) && !boardMembers.has(name),
      ),
    );

  const addRegularMember = (name, preferredGroupIndex = -1) => {
    if (synchronizedGroups.length === 0) {
      return;
    }

    const groupIndex =
      preferredGroupIndex >= 0 &&
      preferredGroupIndex < synchronizedGroups.length
        ? preferredGroupIndex
        : synchronizedGroups.reduce(
            (smallestIndex, group, index) =>
              group.length < synchronizedGroups[smallestIndex].length
                ? index
                : smallestIndex,
            0,
          );

    synchronizedGroups[groupIndex].push(name);
    scheduledRegularMembers.add(name);
  };

  groups.forEach((group, groupIndex) => {
    for (const name of group) {
      if (
        regularMembers.has(name) &&
        !boardMembers.has(name) &&
        !scheduledRegularMembers.has(name)
      ) {
        addRegularMember(name, keepSavedGroupAssignments ? groupIndex : -1);
      }
    }
  });

  for (const name of regular_member_NY) {
    if (!scheduledRegularMembers.has(name) && !boardMembers.has(name)) {
      addRegularMember(name);
    }
  }

  const hasChanges =
    groups.length !== synchronizedGroups.length ||
    synchronizedGroups.some(
      (group, index) =>
        group.length !== groups[index].length ||
        group.some((name, memberIndex) => name !== groups[index][memberIndex]),
    );

  return { groups: synchronizedGroups, hasChanges };
};

const getValidActiveGroup = (activeGroup, groups) =>
  activeGroup !== null && activeGroup >= groups.length ? null : activeGroup;

// Validate a schedule row returned by Supabase before using it in the UI.
const parseSchedule = (row) => {
  if (
    !Array.isArray(row.groups) ||
    !row.groups.every(
      (group) =>
        Array.isArray(group) && group.every((name) => typeof name === "string"),
    )
  ) {
    throw new Error("The saved ruling schedule has an invalid group list.");
  }

  if (
    row.active_group !== null &&
    (!Number.isInteger(row.active_group) ||
      row.active_group < 0 ||
      row.active_group >= row.groups.length)
  ) {
    throw new Error("The saved active group is invalid.");
  }

  return { groups: row.groups, activeGroup: row.active_group };
};

// Return a readable message for database and runtime errors.
const getErrorMessage = (error) => {
  if (error instanceof Error) {
    return error.message;
  }

  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return error.message;
  }

  return "An unexpected error occurred.";
};

const Schedule = () => {
  const member = useMember();
  const { t } = useLanguage();

  const canUpdateActiveDuty = can(
    member.role,
    "update-active-duty",
    "ruling-schedule",
  );
  const memberRosterVersion = JSON.stringify([board_member, regular_member_NY]);
  const [schedule, setSchedule] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let isCurrent = true;

    // Apply live schedule updates and reconcile them with the current roster.
    const handleScheduleChange = (row) => {
      if (!isCurrent || !row || !("groups" in row)) {
        return;
      }

      try {
        const savedSchedule = parseSchedule(row);
        const { groups } = synchronizeGroupMembers(savedSchedule.groups);
        setSchedule({
          ...savedSchedule,
          groups,
          activeGroup: getValidActiveGroup(savedSchedule.activeGroup, groups),
        });
        setError("");
      } catch (scheduleError) {
        setError(getErrorMessage(scheduleError));
      }
    };

    const channel = supabase
      .channel("ruling-schedule")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "ruling_schedule",
          filter: "id=eq.1",
        },
        (payload) => handleScheduleChange(payload.new),
      )
      .subscribe((status, subscriptionError) => {
        if (
          isCurrent &&
          (status === "CHANNEL_ERROR" || status === "TIMED_OUT")
        ) {
          setError(
            subscriptionError?.message ||
              "Live schedule updates are unavailable.",
          );
        }
      });

    // Load or initialize the shared schedule and save roster changes for board members.
    const loadSchedule = async () => {
      try {
        let { data, error: loadError } = await supabase
          .from("ruling_schedule")
          .select("groups, active_group")
          .eq("id", 1)
          .maybeSingle();

        if (loadError) {
          throw loadError;
        }

        if (!data && canUpdateActiveDuty) {
          const { error: initializeError } = await supabase
            .from("ruling_schedule")
            .upsert(
              { id: 1, groups: create_groups(), active_group: null },
              { onConflict: "id", ignoreDuplicates: true },
            );

          if (initializeError) {
            throw initializeError;
          }

          ({ data, error: loadError } = await supabase
            .from("ruling_schedule")
            .select("groups, active_group")
            .eq("id", 1)
            .maybeSingle());

          if (loadError) {
            throw loadError;
          }
        }

        if (isCurrent) {
          if (!data) {
            setSchedule(null);
          } else {
            const savedSchedule = parseSchedule(data);
            const { groups, hasChanges } = synchronizeGroupMembers(
              savedSchedule.groups,
            );
            const activeGroup = getValidActiveGroup(
              savedSchedule.activeGroup,
              groups,
            );

            if (hasChanges && canUpdateActiveDuty) {
              const { data: updatedData, error: updateError } = await supabase
                .from("ruling_schedule")
                .update({ groups, active_group: activeGroup })
                .eq("id", 1)
                .select("groups, active_group")
                .single();

              if (updateError) {
                throw updateError;
              }

              if (isCurrent) {
                setSchedule(parseSchedule(updatedData));
              }
            } else {
              setSchedule({ ...savedSchedule, groups, activeGroup });
            }
          }
        }
      } catch (loadError) {
        if (isCurrent) {
          setError(getErrorMessage(loadError));
        }
      } finally {
        if (isCurrent) {
          setIsLoading(false);
        }
      }
    };

    loadSchedule();

    return () => {
      isCurrent = false;
      void supabase.removeChannel(channel);
    };
  }, [canUpdateActiveDuty, memberRosterVersion]);

  // Persist the board member's active-group selection.
  const handleActiveGroupChange = async (groupIndex) => {
    const nextActiveGroup =
      schedule.activeGroup === groupIndex ? null : groupIndex;

    setIsSaving(true);
    setError("");

    try {
      const { data, error: updateError } = await supabase
        .from("ruling_schedule")
        .update({ active_group: nextActiveGroup })
        .eq("id", 1)
        .select("groups, active_group")
        .single();

      if (updateError) {
        throw updateError;
      }

      setSchedule(parseSchedule(data));
    } catch (updateError) {
      setError(getErrorMessage(updateError));
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <p className="schedule-message" role="status">
        Loading ruling schedule...
      </p>
    );
  }

  if (!schedule) {
    return (
      <p className="schedule-message" role={error ? "alert" : "status"}>
        {error ||
          "The ruling schedule has not been set up yet. A board member must open this page first."}
      </p>
    );
  }
  // `Group ${schedule.activeGroup + 1} is currently selected for active duty.`}
  return (
    <div className="schedule-container">
      <h2 className="schedule-title">{t.all_rules.ruling_schedule.title}</h2>
      <p className="active-duty-status" role="status">
        {schedule.activeGroup === null
          ? "No group is currently selected for active duty."
          : t.all_rules.ruling_schedule.group +
            " " +
            `${schedule.activeGroup + 1}` +
            " " +
            t.all_rules.ruling_schedule.description}
      </p>
      {error && (
        <p className="schedule-error" role="alert">
          {error}
        </p>
      )}

      <div className="groups-grid">
        {schedule.groups.map((group, index) => (
          <div
            className={`group-column ${
              schedule.activeGroup === index ? "active" : ""
            }`}
            key={index}
          >
            <div className="group-header">
              <h3>
                {t.all_rules.ruling_schedule.group} {index + 1}
              </h3>
              <input
                type="checkbox"
                checked={schedule.activeGroup === index}
                disabled={!canUpdateActiveDuty || isSaving}
                aria-label={`Set group ${index + 1} as active duty`}
                onChange={() => void handleActiveGroupChange(index)}
              />
            </div>

            <div className="group-members">
              {group.map((groupMember, memberIndex) => (
                <div className="group-member" key={memberIndex}>
                  <span>{groupMember}</span>
                  {board_member.includes(groupMember) && (
                    <span className="board-label">Board</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Schedule;
