export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

/**
 * Returns the short display line for a match depending on its format/state.
 * Keeps components format-agnostic (Test/ODI/T20 all render correctly).
 */
export function getMatchStatusLine(match) {
  switch (match.state) {
    case "live":
      if (match.format === "Test") {
        return match.session || "In Play";
      }
      if (match.chaseText) {
        return match.chaseText;
      }
      return `${match.overs} Overs`;
    case "innings-break":
      return "Innings Break";
    case "tea":
      return "Tea";
    case "lunch":
      return "Lunch";
    case "rain-delay":
      return "Rain Delay";
    case "upcoming":
      return `${match.date} · ${match.time}`;
    case "completed":
      return match.result;
    case "abandoned":
      return "Abandoned";
    case "postponed":
      return "Postponed";
    default:
      return "";
  }
}