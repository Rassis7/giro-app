export const Updates = {
  channel: undefined,
  runtimeVersion: undefined,
  updateId: undefined,
  isEnabled: false,
  isEmbeddedLaunch: true,
  isEmergencyLaunch: false,
  isUsingEmbeddedUpdate: true,
  reloadAsync: async () => {},
  checkForUpdateAsync: async () => ({ isAvailable: false }),
  fetchUpdateAsync: async () => {},
};

export default {
  Updates,
};
