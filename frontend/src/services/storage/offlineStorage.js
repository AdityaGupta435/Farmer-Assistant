const DB_NAME = "OfflineFarmerAssistant";
const DB_VERSION = 11;

const WEATHER_STORE = "weather";
const DASHBOARD_STORE = "dashboard";
const FARM_CROPS_STORE = "farmCrops";
const CROP_RECOMMENDATION_STORE =
  "cropRecommendations";
const FERTILIZER_RECOMMENDATION_STORE =
  "fertilizerRecommendations";
const IRRIGATION_RECOMMENDATION_STORE =
  "irrigationRecommendations";
const DISEASE_HISTORY_STORE =
  "diseaseHistory";
const GOVERNMENT_SCHEMES_STORE =
  "governmentSchemes";
const FARMS_STORE = "farms";
const FARMER_PROFILE_STORE = "farmerProfile";

const FARMING_TRANSACTIONS_STORE =
  "farmingTransactions";

const FARMING_TRANSACTION_SYNC_STORE =
  "farmingTransactionSync";


/* =========================================================
   DATABASE
========================================================= */

const openDatabase = () => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(
      DB_NAME,
      DB_VERSION
    );

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      const transaction = event.target.transaction;

      const stores = [
        DASHBOARD_STORE,
        WEATHER_STORE,
        FARM_CROPS_STORE,
        CROP_RECOMMENDATION_STORE,
        FERTILIZER_RECOMMENDATION_STORE,
        IRRIGATION_RECOMMENDATION_STORE,
        DISEASE_HISTORY_STORE,
        FARMS_STORE,
        FARMER_PROFILE_STORE,
        FARMING_TRANSACTIONS_STORE,
        FARMING_TRANSACTION_SYNC_STORE,
      ];


      /* =====================================================
         CREATE NORMAL STORES
      ===================================================== */

      stores.forEach((storeName) => {
        if (
          !db.objectStoreNames.contains(
            storeName
          )
        ) {
          db.createObjectStore(storeName);
        }
      });


      /* =====================================================
         GOVERNMENT SCHEMES STORE MIGRATION
      ===================================================== */

      if (
        db.objectStoreNames.contains(
          GOVERNMENT_SCHEMES_STORE
        )
      ) {
        /*
         * The old Government Schemes store was created
         * with keyPath: "id".
         *
         * Our generic cache system uses out-of-line keys:
         *
         * store.put(data, key)
         *
         * Therefore the old store must be recreated.
         */

        const oldStore =
          transaction.objectStore(
            GOVERNMENT_SCHEMES_STORE
          );

        const oldDataRequest =
          oldStore.getAll();


        /*
         * IMPORTANT:
         * The migration below preserves the existing
         * Government Schemes cache structure.
         */

        oldDataRequest.onsuccess = () => {
          const oldData =
            Array.isArray(
              oldDataRequest.result
            )
              ? oldDataRequest.result
              : [];


          /*
           * Remove the incorrectly structured store.
           */

          db.deleteObjectStore(
            GOVERNMENT_SCHEMES_STORE
          );


          /*
           * Create the correct store.
           *
           * IMPORTANT:
           * No keyPath here.
           *
           * This matches saveToStore().
           */

          const newStore =
            db.createObjectStore(
              GOVERNMENT_SCHEMES_STORE
            );


          /*
           * Try to preserve the old cache.
           */

          oldData.forEach((record) => {
            if (!record) {
              return;
            }


            /*
             * Old structure:
             *
             * {
             *   id: "eligible",
             *   farms: [...],
             *   savedAt: "..."
             * }
             */

            if (
              record.id === "eligible" &&
              Array.isArray(record.farms)
            ) {
              newStore.put(
                {
                  data: record.farms,

                  cachedAt:
                    record.savedAt ||
                    new Date().toISOString(),

                  source: "legacy",
                },
                "eligible"
              );

              return;
            }


            /*
             * If an older generic cache entry already
             * has data/cachedAt, preserve it.
             */

            if (
              Object.prototype.hasOwnProperty.call(
                record,
                "data"
              )
            ) {
              newStore.put(
                record,
                record.id || "eligible"
              );
            }
          });
        };
      } else {
        /*
         * First-time creation.
         */

        db.createObjectStore(
          GOVERNMENT_SCHEMES_STORE
        );
      }
    };

    request.onsuccess = () => {
      const db = request.result;

      db.onversionchange = () => {
        db.close();
      };

      resolve(db);
    };

    request.onerror = () => {
      reject(request.error);
    };
  });
};


/* =========================================================
   CACHE ENTRY
========================================================= */

/*
  Every cached item has this structure:

  {
    data: actual data,
    cachedAt: timestamp,
    source: "online" | "offline"
  }

  Existing cached data without this structure is
  handled safely by getFromStore().
*/

const createCacheEntry = (
  data,
  source = "online"
) => {
  return {
    data,
    cachedAt: new Date().toISOString(),
    source,
  };
};


/* =========================================================
   GENERIC STORE HELPERS
========================================================= */

const saveToStore = async (
  storeName,
  key,
  data,
  source = "online"
) => {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      storeName,
      "readwrite"
    );

    const store =
      transaction.objectStore(storeName);

    const cacheEntry = createCacheEntry(
      data,
      source
    );

    store.put(cacheEntry, key);

    transaction.oncomplete = () => {
      db.close();
      resolve(true);
    };

    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };

    transaction.onabort = () => {
      db.close();

      reject(
        transaction.error ||
        new Error(
          "IndexedDB transaction aborted"
        )
      );
    };
  });
};


const getFromStore = async (
  storeName,
  key
) => {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      storeName,
      "readonly"
    );

    const store =
      transaction.objectStore(storeName);

    const request = store.get(key);

    request.onsuccess = () => {
      db.close();

      const result = request.result;

      if (!result) {
        resolve(null);
        return;
      }

      /*
        Backward compatibility:
        Older cache entries may contain raw data.
      */

      if (
        result &&
        typeof result === "object" &&
        Object.prototype.hasOwnProperty.call(
          result,
          "data"
        ) &&
        Object.prototype.hasOwnProperty.call(
          result,
          "cachedAt"
        )
      ) {
        resolve(result);
        return;
      }

      resolve({
        data: result,
        cachedAt: null,
        source: "legacy",
      });
    };

    request.onerror = () => {
      db.close();
      reject(request.error);
    };

    transaction.onabort = () => {
      db.close();

      reject(
        transaction.error ||
        new Error(
          "IndexedDB read aborted"
        )
      );
    };
  });
};


const deleteFromStore = async (
  storeName,
  key
) => {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      storeName,
      "readwrite"
    );

    const store =
      transaction.objectStore(storeName);

    store.delete(key);

    transaction.oncomplete = () => {
      db.close();
      resolve(true);
    };

    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };

    transaction.onabort = () => {
      db.close();

      reject(
        transaction.error ||
        new Error(
          "IndexedDB delete transaction aborted"
        )
      );
    };
  });
};


/* =========================================================
   GET CACHED DATA
========================================================= */

const getCachedData = async (
  storeName,
  key
) => {
  const entry = await getFromStore(
    storeName,
    key
  );

  if (!entry) {
    return null;
  }

  return entry.data;
};


/* =========================================================
   CACHE METADATA
========================================================= */

const getCacheMetadata = async (
  storeName,
  key
) => {
  const entry = await getFromStore(
    storeName,
    key
  );

  if (!entry) {
    return null;
  }

  return {
    cachedAt: entry.cachedAt,
    source: entry.source,
  };
};


/* =========================================================
   DASHBOARD CACHE
========================================================= */

export const saveDashboardOffline = async (
  farmerId,
  data
) => {
  return saveToStore(
    DASHBOARD_STORE,
    farmerId,
    data,
    "online"
  );
};


export const getDashboardOffline = async (
  farmerId
) => {
  return getCachedData(
    DASHBOARD_STORE,
    farmerId
  );
};


export const getDashboardCacheMetadata =
  async (farmerId) => {
    return getCacheMetadata(
      DASHBOARD_STORE,
      farmerId
    );
  };


/* =========================================================
   WEATHER CACHE
========================================================= */

export const saveWeatherOffline = async (
  locationKey,
  data
) => {
  return saveToStore(
    WEATHER_STORE,
    locationKey,
    data,
    "online"
  );
};


export const getWeatherOffline = async (
  locationKey
) => {
  return getCachedData(
    WEATHER_STORE,
    locationKey
  );
};


export const getWeatherCacheMetadata =
  async (locationKey) => {
    return getCacheMetadata(
      WEATHER_STORE,
      locationKey
    );
  };


/* =========================================================
   FARM CROPS CACHE
========================================================= */

export const saveFarmCropsOffline = async (
  farmId,
  data
) => {
  return saveToStore(
    FARM_CROPS_STORE,
    farmId,
    data,
    "online"
  );
};


export const getFarmCropsOffline = async (
  farmId
) => {
  return getCachedData(
    FARM_CROPS_STORE,
    farmId
  );
};


export const getFarmCropsCacheMetadata =
  async (farmId) => {
    return getCacheMetadata(
      FARM_CROPS_STORE,
      farmId
    );
  };


/* =========================================================
   CROP RECOMMENDATION CACHE
========================================================= */

export const saveCropRecommendationsOffline =
  async (cacheKey, data) => {
    return saveToStore(
      CROP_RECOMMENDATION_STORE,
      cacheKey,
      data,
      "online"
    );
  };


export const getCropRecommendationsOffline =
  async (cacheKey) => {
    return getCachedData(
      CROP_RECOMMENDATION_STORE,
      cacheKey
    );
  };


export const getCropRecommendationsCacheMetadata =
  async (cacheKey) => {
    return getCacheMetadata(
      CROP_RECOMMENDATION_STORE,
      cacheKey
    );
  };


/* =========================================================
   FERTILIZER RECOMMENDATION CACHE
========================================================= */

export const saveFertilizerRecommendationsOffline =
  async (cacheKey, data) => {
    return saveToStore(
      FERTILIZER_RECOMMENDATION_STORE,
      cacheKey,
      data,
      "online"
    );
  };


export const getFertilizerRecommendationsOffline =
  async (cacheKey) => {
    return getCachedData(
      FERTILIZER_RECOMMENDATION_STORE,
      cacheKey
    );
  };


export const getFertilizerRecommendationsCacheMetadata =
  async (cacheKey) => {
    return getCacheMetadata(
      FERTILIZER_RECOMMENDATION_STORE,
      cacheKey
    );
  };


/* =========================================================
   IRRIGATION RECOMMENDATION CACHE
========================================================= */

export const saveIrrigationRecommendationsOffline =
  async (cacheKey, data) => {
    return saveToStore(
      IRRIGATION_RECOMMENDATION_STORE,
      cacheKey,
      data,
      "online"
    );
  };


export const getIrrigationRecommendationsOffline =
  async (cacheKey) => {
    return getCachedData(
      IRRIGATION_RECOMMENDATION_STORE,
      cacheKey
    );
  };


export const getIrrigationRecommendationsCacheMetadata =
  async (cacheKey) => {
    return getCacheMetadata(
      IRRIGATION_RECOMMENDATION_STORE,
      cacheKey
    );
  };


/* =========================================================
   DISEASE HISTORY
========================================================= */

/*
  Disease detection result is stored locally.

  Each history item:

  {
    id,
    data,
    cachedAt,
    source
  }

  The actual disease API response is stored inside
  data so that the complete result can be viewed later.
*/

export const saveDiseaseHistory = async (
  result
) => {
  if (!result) {
    return false;
  }

  const historyId =
    `disease_${Date.now()}_${Math.random()
      .toString(36)
      .slice(2, 8)}`;

  return saveToStore(
    DISEASE_HISTORY_STORE,
    historyId,
    result,
    "online"
  );
};


/*
  Get all disease history entries.

  Newest result appears first.
*/

export const getDiseaseHistory =
  async () => {
    const db = await openDatabase();

    return new Promise((resolve, reject) => {
      const transaction = db.transaction(
        DISEASE_HISTORY_STORE,
        "readonly"
      );

      const store =
        transaction.objectStore(
          DISEASE_HISTORY_STORE
        );

      const results = [];

      /*
        Disease history uses an out-of-line IndexedDB key.
        getAll() returns only the stored value, not the key,
        so entry.id becomes undefined.

        Use a cursor so we can preserve the IndexedDB key
        as the history item's id.
      */

      const request = store.openCursor();

      request.onsuccess = () => {
        const cursor = request.result;

        if (!cursor) {
          db.close();

          results.sort((a, b) => {
            const dateA =
              new Date(
                a?.cachedAt || 0
              ).getTime();

            const dateB =
              new Date(
                b?.cachedAt || 0
              ).getTime();

            return dateB - dateA;
          });

          resolve(results);
          return;
        }

        results.push({
          id: cursor.primaryKey,
          ...cursor.value,
        });

        cursor.continue();
      };

      request.onerror = () => {
        db.close();
        reject(request.error);
      };

      transaction.onabort = () => {
        db.close();

        reject(
          transaction.error ||
          new Error(
            "Disease history read aborted"
          )
        );
      };
    });
  };


/*
  Get one disease history result.
*/

export const getDiseaseHistoryItem =
  async (historyId) => {
    return getFromStore(
      DISEASE_HISTORY_STORE,
      historyId
    );
  };


/*
  Delete one disease history result.
*/

export const deleteDiseaseHistory =
  async (historyId) => {
    return deleteFromStore(
      DISEASE_HISTORY_STORE,
      historyId
    );
  };


/*
  Delete complete disease history.
*/

export const clearDiseaseHistory =
  async () => {
    const db = await openDatabase();

    return new Promise((resolve, reject) => {
      const transaction = db.transaction(
        DISEASE_HISTORY_STORE,
        "readwrite"
      );

      const store =
        transaction.objectStore(
          DISEASE_HISTORY_STORE
        );

      store.clear();

      transaction.oncomplete = () => {
        db.close();
        resolve(true);
      };

      transaction.onerror = () => {
        db.close();
        reject(transaction.error);
      };

      transaction.onabort = () => {
        db.close();

        reject(
          transaction.error ||
          new Error(
            "Disease history clear aborted"
          )
        );
      };
    });
  };


/* =========================================================
   GENERIC CACHE INFORMATION
========================================================= */

export const getCacheInfo = async (
  storeName,
  key
) => {
  return getCacheMetadata(
    storeName,
    key
  );
};


/* =========================================================
   FARMER PROFILE CACHE
========================================================= */

export const saveFarmerProfileOffline = async (
  farmerId,
  data
) => {
  if (!farmerId || !data) {
    return false;
  }

  return saveToStore(
    FARMER_PROFILE_STORE,
    farmerId,
    data,
    "online"
  );
};


export const getFarmerProfileOffline = async (
  farmerId
) => {
  return getCachedData(
    FARMER_PROFILE_STORE,
    farmerId
  );
};


export const getFarmerProfileCacheMetadata =
  async (farmerId) => {
    return getCacheMetadata(
      FARMER_PROFILE_STORE,
      farmerId
    );
  };


/* =========================================================
   FARMS CACHE
========================================================= */

export const saveFarmsOffline = async (
  farmerId,
  data
) => {
  if (!farmerId || !Array.isArray(data)) {
    return false;
  }

  return saveToStore(
    FARMS_STORE,
    farmerId,
    data,
    "online"
  );
};


export const getFarmsOffline = async (
  farmerId
) => {
  return getCachedData(
    FARMS_STORE,
    farmerId
  );
};


export const getFarmsCacheMetadata = async (
  farmerId
) => {
  return getCacheMetadata(
    FARMS_STORE,
    farmerId
  );
};


/* =========================================================
   GOVERNMENT SCHEMES CACHE
========================================================= */

export const saveGovernmentSchemesOffline =
  async (farms) => {
    if (!Array.isArray(farms)) {
      return false;
    }

    return saveToStore(
      GOVERNMENT_SCHEMES_STORE,
      "eligible",
      farms,
      "online"
    );
  };


export const getGovernmentSchemesOffline =
  async () => {
    return getCachedData(
      GOVERNMENT_SCHEMES_STORE,
      "eligible"
    );
  };


export const getGovernmentSchemesCacheMetadata =
  async () => {
    return getCacheMetadata(
      GOVERNMENT_SCHEMES_STORE,
      "eligible"
    );
  };


/* =========================================================
   FARMING TRANSACTIONS OFFLINE
========================================================= */

const generateLocalTransactionId = () => {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `local_${Date.now()}_${Math.random()
    .toString(36)
    .slice(2, 10)}`;
};


/* =========================================================
   NORMALIZE OFFLINE TRANSACTION
========================================================= */

const normalizeFarmingTransaction = (
  transaction
) => {
  if (!transaction) {
    return null;
  }

  const localId =
    transaction.localId ||
    generateLocalTransactionId();

  const now =
    new Date().toISOString();

  return {
    ...transaction,

    localId,

    serverId:
      transaction.serverId ||
      transaction._id ||
      null,

    syncStatus:
      transaction.syncStatus ||
      "pending",

    syncError:
      transaction.syncError ||
      "",

    createdAt:
      transaction.createdAt ||
      now,

    updatedAt: now,
  };
};


/* =========================================================
   SAVE FARMING TRANSACTION OFFLINE
========================================================= */

export const saveFarmingTransactionOffline =
  async (transaction) => {
    if (!transaction) {
      return null;
    }

    const offlineTransaction =
      normalizeFarmingTransaction(
        transaction
      );

    const db = await openDatabase();

    return new Promise((resolve, reject) => {
      const transactionObject =
        db.transaction(
          FARMING_TRANSACTIONS_STORE,
          "readwrite"
        );

      const store =
        transactionObject.objectStore(
          FARMING_TRANSACTIONS_STORE
        );

      store.put(
        offlineTransaction,
        offlineTransaction.localId
      );

      transactionObject.oncomplete = () => {
        db.close();

        resolve(
          offlineTransaction
        );
      };

      transactionObject.onerror = () => {
        db.close();

        reject(
          transactionObject.error
        );
      };

      transactionObject.onabort = () => {
        db.close();

        reject(
          transactionObject.error ||
          new Error(
            "Offline transaction save aborted."
          )
        );
      };
    });
  };


/* =========================================================
   GET OFFLINE FARMING TRANSACTIONS
========================================================= */

export const getFarmingTransactionsOffline =
  async () => {
    const db = await openDatabase();

    return new Promise((resolve, reject) => {
      const transactionObject =
        db.transaction(
          FARMING_TRANSACTIONS_STORE,
          "readonly"
        );

      const store =
        transactionObject.objectStore(
          FARMING_TRANSACTIONS_STORE
        );

      const request =
        store.getAll();

      request.onsuccess = () => {
        const transactions =
          Array.isArray(
            request.result
          )
            ? request.result
            : [];

        transactions.sort((a, b) => {
          const dateA =
            new Date(
              a?.date ||
              a?.createdAt ||
              0
            ).getTime();

          const dateB =
            new Date(
              b?.date ||
              b?.createdAt ||
              0
            ).getTime();

          return dateB - dateA;
        });

        db.close();

        resolve(
          transactions
        );
      };

      request.onerror = () => {
        db.close();

        reject(
          request.error
        );
      };

      transactionObject.onabort = () => {
        db.close();

        reject(
          transactionObject.error ||
          new Error(
            "Offline transactions read aborted."
          )
        );
      };
    });
  };


/* =========================================================
   UPDATE OFFLINE FARMING TRANSACTION
========================================================= */

export const updateFarmingTransactionOffline =
  async (
    localId,
    updates = {}
  ) => {
    if (!localId) {
      return null;
    }

    const db = await openDatabase();

    return new Promise((resolve, reject) => {
      const transactionObject =
        db.transaction(
          FARMING_TRANSACTIONS_STORE,
          "readwrite"
        );

      const store =
        transactionObject.objectStore(
          FARMING_TRANSACTIONS_STORE
        );

      const request =
        store.get(localId);

      request.onsuccess = () => {
        const existing =
          request.result;

        if (!existing) {
          transactionObject.__updatedTransaction =
            null;

          return;
        }

        const updated = {
          ...existing,

          ...updates,

          localId,

          syncStatus:
            "pending",

          syncError: "",

          updatedAt:
            new Date().toISOString(),
        };

        store.put(
          updated,
          localId
        );

        transactionObject.__updatedTransaction =
          updated;
      };

      request.onerror = () => {
        reject(
          request.error
        );
      };

      transactionObject.oncomplete = () => {
        db.close();

        resolve(
          transactionObject.__updatedTransaction ||
          null
        );
      };

      transactionObject.onerror = () => {
        db.close();

        reject(
          transactionObject.error
        );
      };

      transactionObject.onabort = () => {
        db.close();

        reject(
          transactionObject.error ||
          new Error(
            "Offline transaction update aborted."
          )
        );
      };
    });
  };


/* =========================================================
   DELETE OFFLINE FARMING TRANSACTION
========================================================= */

export const deleteFarmingTransactionOffline =
  async (localId) => {
    if (!localId) {
      return false;
    }

    const db = await openDatabase();

    return new Promise((resolve, reject) => {
      const transactionObject =
        db.transaction(
          FARMING_TRANSACTIONS_STORE,
          "readwrite"
        );

      const store =
        transactionObject.objectStore(
          FARMING_TRANSACTIONS_STORE
        );

      store.delete(localId);

      transactionObject.oncomplete = () => {
        db.close();

        resolve(true);
      };

      transactionObject.onerror = () => {
        db.close();

        reject(
          transactionObject.error
        );
      };

      transactionObject.onabort = () => {
        db.close();

        reject(
          transactionObject.error ||
          new Error(
            "Offline transaction delete aborted."
          )
        );
      };
    });
  };


/* =========================================================
   ADD FARMING TRANSACTION TO SYNC QUEUE
========================================================= */

export const addFarmingTransactionToSyncQueue =
  async (transaction) => {
    if (!transaction?.localId) {
      return false;
    }

    const db = await openDatabase();

    const queueItem = {
      localId:
        transaction.localId,

      serverId:
        transaction.serverId ||
        null,

      operation:
        transaction.operation ||
        "create",

      payload: {
        farmId:
          transaction.farmId,

        farmCropId:
          transaction.farmCropId,

        type:
          transaction.type,

        category:
          transaction.category,

        amount:
          transaction.amount,

        date:
          transaction.date,

        description:
          transaction.description ||
          "",

        paymentMethod:
          transaction.paymentMethod ||
          "cash",

        notes:
          transaction.notes ||
          "",
      },

      retryCount:
        Number(
          transaction.retryCount
        ) || 0,

      syncStatus:
        "pending",

      lastError:
        transaction.lastError ||
        "",

      createdAt:
        transaction.createdAt ||
        new Date().toISOString(),

      updatedAt:
        new Date().toISOString(),
    };

    return new Promise((resolve, reject) => {
      const transactionObject =
        db.transaction(
          FARMING_TRANSACTION_SYNC_STORE,
          "readwrite"
        );

      const store =
        transactionObject.objectStore(
          FARMING_TRANSACTION_SYNC_STORE
        );

      store.put(
        queueItem,
        transaction.localId
      );

      transactionObject.oncomplete = () => {
        db.close();

        resolve(true);
      };

      transactionObject.onerror = () => {
        db.close();

        reject(
          transactionObject.error
        );
      };

      transactionObject.onabort = () => {
        db.close();

        reject(
          transactionObject.error ||
          new Error(
            "Farming transaction sync queue save aborted."
          )
        );
      };
    });
  };


/* =========================================================
   GET FARMING TRANSACTION SYNC QUEUE
========================================================= */

export const getFarmingTransactionSyncQueue =
  async () => {
    const db = await openDatabase();

    return new Promise((resolve, reject) => {
      const transactionObject =
        db.transaction(
          FARMING_TRANSACTION_SYNC_STORE,
          "readonly"
        );

      const store =
        transactionObject.objectStore(
          FARMING_TRANSACTION_SYNC_STORE
        );

      const request =
        store.getAll();

      request.onsuccess = () => {
        const queue =
          Array.isArray(
            request.result
          )
            ? request.result
            : [];

        queue.sort((a, b) => {
          const dateA =
            new Date(
              a?.createdAt || 0
            ).getTime();

          const dateB =
            new Date(
              b?.createdAt || 0
            ).getTime();

          return dateA - dateB;
        });

        db.close();

        resolve(queue);
      };

      request.onerror = () => {
        db.close();

        reject(
          request.error
        );
      };

      transactionObject.onabort = () => {
        db.close();

        reject(
          transactionObject.error ||
          new Error(
            "Farming transaction sync queue read aborted."
          )
        );
      };
    });
  };


/* =========================================================
   UPDATE SYNC QUEUE ITEM
========================================================= */

export const updateFarmingTransactionSyncQueueItem =
  async (
    localId,
    updates = {}
  ) => {
    if (!localId) {
      return null;
    }

    const db = await openDatabase();

    return new Promise((resolve, reject) => {
      const transactionObject =
        db.transaction(
          FARMING_TRANSACTION_SYNC_STORE,
          "readwrite"
        );

      const store =
        transactionObject.objectStore(
          FARMING_TRANSACTION_SYNC_STORE
        );

      const request =
        store.get(localId);

      request.onsuccess = () => {
        const existing =
          request.result;

        if (!existing) {
          transactionObject.__updatedQueueItem =
            null;

          return;
        }

        const updated = {
          ...existing,

          ...updates,

          localId,

          updatedAt:
            new Date().toISOString(),
        };

        store.put(
          updated,
          localId
        );

        transactionObject.__updatedQueueItem =
          updated;
      };

      request.onerror = () => {
        reject(
          request.error
        );
      };

      transactionObject.oncomplete = () => {
        db.close();

        resolve(
          transactionObject.__updatedQueueItem ||
          null
        );
      };

      transactionObject.onerror = () => {
        db.close();

        reject(
          transactionObject.error
        );
      };

      transactionObject.onabort = () => {
        db.close();

        reject(
          transactionObject.error ||
          new Error(
            "Farming transaction sync queue update aborted."
          )
        );
      };
    });
  };


/* =========================================================
   DELETE SYNC QUEUE ITEM
========================================================= */

export const deleteFarmingTransactionSyncQueueItem =
  async (localId) => {
    if (!localId) {
      return false;
    }

    const db = await openDatabase();

    return new Promise((resolve, reject) => {
      const transactionObject =
        db.transaction(
          FARMING_TRANSACTION_SYNC_STORE,
          "readwrite"
        );

      const store =
        transactionObject.objectStore(
          FARMING_TRANSACTION_SYNC_STORE
        );

      store.delete(localId);

      transactionObject.oncomplete = () => {
        db.close();

        resolve(true);
      };

      transactionObject.onerror = () => {
        db.close();

        reject(
          transactionObject.error
        );
      };

      transactionObject.onabort = () => {
        db.close();

        reject(
          transactionObject.error ||
          new Error(
            "Farming transaction sync queue delete aborted."
          )
        );
      };
    });
  };