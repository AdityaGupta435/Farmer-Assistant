import { useEffect, useState } from "react";

import {
  subscribeToNetworkStatus,
} from "../utils/networkStatus";

/* =========================================================
   useNetworkStatus
   ---------------------------------------------------------
   Central React hook for online/offline state.

   Returns:
     {
       isOnline: boolean,
       isOffline: boolean
     }
========================================================= */

const useNetworkStatus = () => {
  const [isOnline, setIsOnline] = useState(() => {
    /*
      navigator is not available during SSR/build
      in some environments, so keep this safe.
    */
    if (
      typeof navigator === "undefined"
    ) {
      return true;
    }

    return navigator.onLine;
  });

  useEffect(() => {
    /*
      Subscribe to browser network changes.

      The utility also sends the current network
      status immediately.
    */
    const cleanup =
      subscribeToNetworkStatus(
        (online) => {
          setIsOnline(online);
        }
      );

    /*
      Remove event listeners when the component
      using this hook is unmounted.
    */
    return cleanup;
  }, []);

  return {
    isOnline,
    isOffline: !isOnline,
  };
};

export default useNetworkStatus;