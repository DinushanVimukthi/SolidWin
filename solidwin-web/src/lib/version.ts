import versionData from "../../version.json";

export function formatAppVersion(data = versionData): string {
  const paddedBuild = String(data.build).padStart(4, "0");
  return `${data.major}.${data.minor}.${paddedBuild}`;
}

export const APP_VERSION = formatAppVersion();
