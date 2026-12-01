export const Platform = {
  OS: 'ios',
  Version: 0,
  isTesting: true,
  select: <T>(specifics: Record<string, T>): T | undefined => specifics[Platform.OS],
};
