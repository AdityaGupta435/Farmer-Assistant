/* =========================================================
   NETWORK STATUS
   Central online/offline utility
========================================================= */


/**
 * Check current browser network status.
 *
 * @returns {boolean}
 */
export const isOnline = () => {
  return navigator.onLine;
};


/**
 * Check current browser offline status.
 *
 * @returns {boolean}
 */
export const isOffline = () => {
  return !navigator.onLine;
};


/**
 * Subscribe to online/offline changes.
 *
 * @param {Function} callback
 * @returns {Function} cleanup function
 */
export const subscribeToNetworkStatus = (
  callback
) => {
  if (typeof callback !== "function") {
    return () => {};
  }

  const handleOnline = () => {
    callback(true);
  };

  const handleOffline = () => {
    callback(false);
  };

  window.addEventListener(
    "online",
    handleOnline
  );

  window.addEventListener(
    "offline",
    handleOffline
  );

  /*
    Send the current status immediately.
    This prevents the UI from waiting for the
    next network event.
  */
  callback(navigator.onLine);

  /*
    Return cleanup function so React components
    can remove the listeners on unmount.
  */
  return () => {
    window.removeEventListener(
      "online",
      handleOnline
    );

    window.removeEventListener(
      "offline",
      handleOffline
    );
  };
};