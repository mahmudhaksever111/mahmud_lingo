export const missionTargets = Object.freeze([1, 3, 6]);
export const missionRewardXp = 30;
export const missionRewardGems = 10;

function count(value) {
  return Number.isSafeInteger(value) && value > 0 ? value : 0;
}

export function countCompletedLessons(state) {
  const english = new Set(state.completed.filter(lesson => Number.isInteger(lesson) && lesson >= 0)).size;
  const other = Object.entries(state.activityCounts ?? {}).filter(([key, value]) =>
    /^course-(tr|ug|ar)-\d+$/u.test(key) && count(value)).length;
  return english + other;
}

export function settleMissionRewards(state) {
  const completed = countCompletedLessons(state);
  const reached = missionTargets.filter(target => completed >= target).length;
  const rewarded = count(state.rewardedMissions);
  const newRewards = Math.max(0, reached - rewarded);
  if (!newRewards) return 0;

  state.rewardedMissions = reached;
  state.gems = count(state.gems) + newRewards * missionRewardGems;
  state.potions = count(state.potions) + newRewards;
  return newRewards;
}

export function spendPotion(state) {
  const potions = count(state.potions);
  if (!potions) return false;
  state.potions = potions - 1;
  return true;
}
