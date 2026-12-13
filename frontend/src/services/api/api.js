import { getAuthSession } from "../storage/authStorage";

import {
  saveDashboardOffline,
  getDashboardOffline,
  saveWeatherOffline,
  getWeatherOffline,
  saveFarmCropsOffline,
  getFarmCropsOffline,
  saveCropRecommendationsOffline,
  getCropRecommendationsOffline,
  saveFertilizerRecommendationsOffline,
  getFertilizerRecommendationsOffline,
  saveIrrigationRecommendationsOffline,
  getIrrigationRecommendationsOffline,
  saveGovernmentSchemesOffline,
  getGovernmentSchemesOffline,
  saveFarmerProfileOffline,
  getFarmerProfileOffline,
  saveFarmsOffline,
  getFarmsOffline,
} from "../storage/offlineStorage";

const API_BASE_URL = import.meta.env.DEV
  ? "http://localhost:5000/api"
  : "/api";

/* =========================
   API REQUEST
========================= */

const apiRequest = async (
  endpoint,
  options = {}
) => {
  const authSession = getAuthSession();

  const token = authSession?.token;

  const headers = {
    "Content-Type": "application/json",

    ...(token && {
      Authorization: `Bearer ${token}`,
    }),

    ...(options.headers || {}),
  };

  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
    {
      ...options,
      headers,
    }
  );

  let data;

  try {
    data = await response.json();
  } catch {
    data = {
      success: false,
      message: "Invalid server response",
    };
  }

  if (!response.ok) {
    throw new Error(
      data.message ||
        `Request failed with status ${response.status}`
    );
  }

  return data;
};

/* =========================
   DASHBOARD
========================= */

export const getFarmerDashboard = async (
  farmerId
) => {
  try {
    const result =
      await apiRequest(
        `/farmers/${farmerId}/dashboard`
      );

    await saveDashboardOffline(
      farmerId,
      result.data
    );

    return {
      ...result,
      offline: false,
    };
  } catch (error) {
    console.warn(
      "Dashboard API unavailable. Trying offline cache..."
    );

    try {
      const cachedData =
        await getDashboardOffline(
          farmerId
        );

      if (cachedData) {
        return {
          success: true,
          data: cachedData,
          offline: true,
        };
      }
    } catch (cacheError) {
      console.error(
        "Offline dashboard cache error:",
        cacheError
      );
    }

    throw error;
  }
};

/* =========================
   FARMER
========================= */

export const getFarmer = async (
  farmerId
) => {
  try {
    const result = await apiRequest(
      `/farmers/${farmerId}`
    );

    if (result?.data) {
      try {
        await saveFarmerProfileOffline(
          farmerId,
          result.data
        );
      } catch (cacheError) {
        console.warn(
          "Farmer profile cache save failed:",
          cacheError
        );
      }
    }

    return {
      ...result,
      offline: false,
    };
  } catch (error) {
    try {
      const cachedFarmer =
        await getFarmerProfileOffline(farmerId);

      if (cachedFarmer) {
        return {
          success: true,
          data: cachedFarmer,
          offline: true,
        };
      }
    } catch (cacheError) {
      console.error(
        "Offline farmer profile cache error:",
        cacheError
      );
    }

    throw error;
  }
};

/* =========================
   FARMER PROFILE
========================= */

export const updateFarmer = async (
  farmerId,
  data
) => {
  const result = await apiRequest(
    `/farmers/${farmerId}`,
    {
      method: "PUT",
      body: JSON.stringify(data),
    }
  );

  if (result?.data) {
    try {
      await saveFarmerProfileOffline(
        farmerId,
        result.data
      );
    } catch (cacheError) {
      console.warn(
        "Updated farmer profile cache save failed:",
        cacheError
      );
    }
  }

  return {
    ...result,
    offline: false,
  };
};

/* =========================
   FARM CRUD
========================= */

export const createFarm = async (
  farmerId,
  data
) => {
  return apiRequest(
    "/farms",
    {
      method: "POST",
      body: JSON.stringify({
        farmerId,
        ...data,
      }),
    }
  );
};

export const updateFarm = async (
  farmId,
  data
) => {
  return apiRequest(
    `/farms/${farmId}`,
    {
      method: "PUT",
      body: JSON.stringify(data),
    }
  );
};

export const deleteFarm = async (
  farmId
) => {
  return apiRequest(
    `/farms/${farmId}`,
    {
      method: "DELETE",
    }
  );
};

/* =========================
   FARM
========================= */

export const getFarm = (
  farmId
) => {
  return apiRequest(
    `/farms/${farmId}`
  );
};

export const getFarmerFarms = async (
  farmerId
) => {
  try {
    const result = await apiRequest(
      `/farms/farmer/${farmerId}`
    );

    const farms = Array.isArray(result?.data)
      ? result.data
      : [];

    try {
      await saveFarmsOffline(
        farmerId,
        farms
      );
    } catch (cacheError) {
      console.warn(
        "Farm cache save failed:",
        cacheError
      );
    }

    return {
      ...result,
      data: farms,
      offline: false,
    };
  } catch (error) {
    try {
      const cachedFarms =
        await getFarmsOffline(farmerId);

      if (Array.isArray(cachedFarms)) {
        return {
          success: true,
          data: cachedFarms,
          offline: true,
        };
      }
    } catch (cacheError) {
      console.error(
        "Offline farms cache error:",
        cacheError
      );
    }

    throw error;
  }
};

/* =========================
   LOGIN
========================= */

export const loginUser = async (
  phone,
  password
) => {
  return apiRequest(
    "/auth/login",
    {
      method: "POST",

      body: JSON.stringify({
        phone,
        password,
      }),
    }
  );
};

/* =========================
   WEATHER
========================= */

export const getFarmerWeather = async (
  latitude,
  longitude,
  language = "hi",
  soilType = null,
  waterSource = null,
  crop = null
) => {
  const locationKey =
    `${latitude}_${longitude}`;

  try {
    const params =
      new URLSearchParams({
        latitude,
        longitude,
        language,
      });

    if (soilType) {
      params.append(
        "soilType",
        soilType
      );
    }

    if (waterSource) {
      params.append(
        "waterSource",
        waterSource
      );
    }

    if (crop) {
      params.append(
        "crop",
        crop
      );
    }

    const result =
      await apiRequest(
        `/weather?${params.toString()}`
      );

    const cacheData = {
      ...result,
      cachedAt:
        new Date().toISOString(),
    };

    await saveWeatherOffline(
      locationKey,
      cacheData
    );

    return {
      ...result,
      offline: false,
      cachedAt:
        cacheData.cachedAt,
    };
  } catch (error) {
    console.warn(
      "Weather API unavailable. Trying offline cache..."
    );

    try {
      const cachedData =
        await getWeatherOffline(
          locationKey
        );

      if (cachedData) {
        return {
          ...cachedData,
          offline: true,
        };
      }
    } catch (cacheError) {
      console.error(
        "Offline weather cache error:",
        cacheError
      );
    }

    throw error;
  }
};

// /* =========================
//    FARM CROPS
// ========================= */

// export const getFarmCrops = async (
//   farmId
// ) => {
//   try {
//     const result =
//       await apiRequest(
//         `/farm-crops/farm/${encodeURIComponent(
//           farmId
//         )}`
//       );

//     await saveFarmCropsOffline(
//       farmId,
//       result.data || []
//     );

//     return {
//       ...result,
//       offline: false,
//     };
//   } catch (error) {
//     console.warn(
//       `Farm crops API unavailable for ${farmId}. Trying offline cache...`
//     );

//     try {
//       const cachedData =
//         await getFarmCropsOffline(
//           farmId
//         );

//       if (cachedData) {
//         return {
//           success: true,
//           data: cachedData,
//           offline: true,
//         };
//       }
//     } catch (cacheError) {
//       console.error(
//         "Offline farm crops cache error:",
//         cacheError
//       );
//     }

//     throw error;
//   }
// };

/* =========================
   CROP RECOMMENDATIONS
========================= */

export const getCropRecommendations =
  async ({
    soilType,
    season,
    waterAvailability,
    region,
  }) => {
    const cacheKey =
      JSON.stringify({
        soilType,
        season,
        waterAvailability,
        region,
      });

    try {
      const result =
        await apiRequest(
          "/crops/recommend",
          {
            method: "POST",

            body: JSON.stringify({
              soilType,
              season,
              waterAvailability,
              region,
            }),
          }
        );

      await saveCropRecommendationsOffline(
        cacheKey,
        result.data || []
      );

      return {
        ...result,
        offline: false,
      };
    } catch (error) {
      console.warn(
        "Crop recommendation API unavailable. Trying offline cache..."
      );

      try {
        const cachedData =
          await getCropRecommendationsOffline(
            cacheKey
          );

        if (cachedData) {
          return {
            success: true,
            count: cachedData.length,
            data: cachedData,
            offline: true,
          };
        }
      } catch (cacheError) {
        console.error(
          "Offline crop recommendation cache error:",
          cacheError
        );
      }

      throw error;
    }
  };

/* =========================
   FERTILIZER RECOMMENDATIONS
========================= */

export const getFertilizerRecommendations =
  async ({
    crop,
    soilType,
  }) => {
    const cacheKey =
      JSON.stringify({
        crop,
        soilType,
      });

    try {
      const result =
        await apiRequest(
          "/fertilizers/recommend",
          {
            method: "POST",

            body: JSON.stringify({
              crop,
              soilType,
            }),
          }
        );

      await saveFertilizerRecommendationsOffline(
        cacheKey,
        result.data || []
      );

      return {
        ...result,
        offline: false,
      };
    } catch (error) {
      console.warn(
        "Fertilizer recommendation API unavailable. Trying offline cache..."
      );

      try {
        const cachedData =
          await getFertilizerRecommendationsOffline(
            cacheKey
          );

        if (cachedData) {
          return {
            success: true,
            count: cachedData.length,
            data: cachedData,
            offline: true,
          };
        }
      } catch (cacheError) {
        console.error(
          "Offline fertilizer recommendation cache error:",
          cacheError
        );
      }

      throw error;
    }
  };

/* =========================
   IRRIGATION RECOMMENDATIONS
========================= */

export const getIrrigationRecommendations =
  async ({
    soilType,
    season,
    waterAvailability,
  }) => {
    const cacheKey =
      JSON.stringify({
        soilType,
        season,
        waterAvailability,
      });

    try {
      const result =
        await apiRequest(
          "/irrigation/recommend",
          {
            method: "POST",

            body: JSON.stringify({
              soilType,
              season,
              waterAvailability,
            }),
          }
        );

      await saveIrrigationRecommendationsOffline(
        cacheKey,
        result.data || []
      );

      return {
        ...result,
        offline: false,
      };
    } catch (error) {
      console.warn(
        "Irrigation recommendation API unavailable. Trying offline cache..."
      );

      try {
        const cachedData =
          await getIrrigationRecommendationsOffline(
            cacheKey
          );

        if (cachedData) {
          return {
            success: true,
            count: cachedData.length,
            data: cachedData,
            offline: true,
          };
        }
      } catch (cacheError) {
        console.error(
          "Offline irrigation recommendation cache error:",
          cacheError
        );
      }

      throw error;
    }
  };

 
  /* =========================================================
   GOVERNMENT SCHEMES
========================================================= */

/*
  Get Government Schemes that are eligible for
  the currently logged-in farmer.

  Online:
    API → save farms/crops/schemes → return result

  Offline:
    API unavailable → IndexedDB → return cached result
*/

export const getMyEligibleGovernmentSchemes =
  async () => {
    try {
      const result =
        await apiRequest(
          "/government-schemes/my-eligible",
          {
            method: "GET",
          }
        );

      /*
       * Validate API response before caching.
       */
      if (
        !result ||
        !result.success
      ) {
        throw new Error(
          result?.message ||
            "Government schemes could not be loaded."
        );
      }

      const farms =
        Array.isArray(result.farms)
          ? result.farms
          : [];

      /*
       * Save only the farms array.
       *
       * The existing offlineStorage layer wraps
       * the data inside its standard cache structure:
       *
       * {
       *   data,
       *   cachedAt,
       *   source
       * }
       */
      try {
        await saveGovernmentSchemesOffline(
          farms
        );
      } catch (cacheError) {
        /*
         * Cache failure must not make a successful
         * online API request fail.
         */
        console.warn(
          "Government schemes cache save failed:",
          cacheError
        );
      }

      return {
        ...result,
        farms,
        offline: false,
      };

    } catch (error) {
      console.warn(
        "Government schemes API unavailable. Trying offline cache..."
      );

      /*
       * Try IndexedDB cache.
       */
      try {
        const cachedFarms =
          await getGovernmentSchemesOffline();

        if (
          Array.isArray(cachedFarms) &&
          cachedFarms.length > 0
        ) {
          /*
           * Recalculate counts from cached data.
           *
           * This keeps the response shape compatible
           * with the online API.
           */

          const totalEligible =
            cachedFarms.reduce(
              (farmTotal, farm) => {
                const crops =
                  Array.isArray(
                    farm?.crops
                  )
                    ? farm.crops
                    : [];

                return (
                  farmTotal +
                  crops.reduce(
                    (cropTotal, crop) =>
                      cropTotal +
                      (Array.isArray(
                        crop?.schemes
                      )
                        ? crop.schemes.length
                        : 0),
                    0
                  )
                );
              },
              0
            );


          const uniqueSchemeIds =
            new Set();

          cachedFarms.forEach(
            (farm) => {
              const crops =
                Array.isArray(
                  farm?.crops
                )
                  ? farm.crops
                  : [];

              crops.forEach(
                (crop) => {
                  const schemes =
                    Array.isArray(
                      crop?.schemes
                    )
                      ? crop.schemes
                      : [];

                  schemes.forEach(
                    (scheme) => {
                      const schemeId =
                        scheme?.scheme?.id ||
                        scheme?._id;

                      if (schemeId) {
                        uniqueSchemeIds.add(
                          String(
                            schemeId
                          )
                        );
                      }
                    }
                  );
                }
              );
            }
          );


          return {
            success: true,

            count:
              uniqueSchemeIds.size,

            totalEligible,

            farms: cachedFarms,

            offline: true,
          };
        }
      } catch (cacheError) {
        console.error(
          "Government schemes offline cache error:",
          cacheError
        );
      }

      /*
       * No API response and no cache.
       * Let the component display its error state.
       */
      throw error;
    }
  };


/*
  Get one Government Scheme by ID.

  Scheme details are intentionally NOT cached here yet.
  We will add per-scheme detail caching separately after
  the listing flow is stable.
*/

export const getGovernmentSchemeById =
  async (id) => {
    if (!id) {
      throw new Error(
        "Government scheme ID is required."
      );
    }

    return apiRequest(
      `/government-schemes/${encodeURIComponent(
        id
      )}`,
      {
        method: "GET",
      }
    );
  };


  // =====================================================
// FARM CROP MANAGEMENT APIs
// =====================================================

export const getCrops = async ({
  search = "",
  category = "",
  page = 1,
  limit = 50,
} = {}) => {
  const params = new URLSearchParams();

  const cleanSearch = String(search).trim();
  const cleanCategory = String(category).trim();

  if (cleanSearch) {
    params.set("search", cleanSearch);
  }

  if (cleanCategory) {
    params.set("category", cleanCategory);
  }

  params.set("page", String(page));
  params.set("limit", String(limit));

  return apiRequest(
    `/crops?${params.toString()}`
  );
};


export const createFarmCrop = async (data) => {
  return apiRequest("/farm-crops", {
    method: "POST",
    body: JSON.stringify(data),
  });
};


export const updateFarmCrop = async (
  farmCropId,
  data
) => {
  return apiRequest(
    `/farm-crops/${encodeURIComponent(farmCropId)}`,
    {
      method: "PUT",
      body: JSON.stringify(data),
    }
  );
};


export const deleteFarmCrop = async (
  farmCropId
) => {
  return apiRequest(
    `/farm-crops/${encodeURIComponent(farmCropId)}`,
    {
      method: "DELETE",
    }
  );
};


export const getFarmCrops = async (
  farmId
) => {
  try {
    const result = await apiRequest(
      `/farm-crops/farm/${encodeURIComponent(farmId)}`
    );

    await saveFarmCropsOffline(
      farmId,
      result.data || []
    );

    return {
      ...result,
      offline: false,
    };
  } catch (error) {
    const cachedData =
      await getFarmCropsOffline(farmId);

    if (cachedData) {
      return {
        success: true,
        data: cachedData,
        offline: true,
      };
    }

    throw error;
  }
};



/* =========================================================
   FARMING EXPENSES & INCOME
========================================================= */

/*
  Create a farming expense or income transaction.
*/
export const createFarmingTransaction = async (
  data
) => {
  return apiRequest(
    "/farming-transactions",
    {
      method: "POST",
      body: JSON.stringify(data),
    }
  );
};


/*
  Get farming transaction history.

  Supported filters:
    farmId
    farmCropId
    type
    category
    startDate
    endDate
    page
    limit
*/
export const getFarmingTransactions = async ({
  farmId = "",
  farmCropId = "",
  type = "",
  category = "",
  startDate = "",
  endDate = "",
  page = 1,
  limit = 20,
} = {}) => {
  const params = new URLSearchParams();

  if (farmId) {
    params.set("farmId", farmId);
  }

  if (farmCropId) {
    params.set("farmCropId", farmCropId);
  }

  if (type) {
    params.set("type", type);
  }

  if (category) {
    params.set("category", category);
  }

  if (startDate) {
    params.set("startDate", startDate);
  }

  if (endDate) {
    params.set("endDate", endDate);
  }

  params.set("page", String(page));
  params.set("limit", String(limit));

  return apiRequest(
    `/farming-transactions?${params.toString()}`
  );
};


/*
  Get overall expense / income / profit summary.
*/
export const getFarmingTransactionSummary = async ({
  farmId = "",
  farmCropId = "",
  startDate = "",
  endDate = "",
} = {}) => {
  const params = new URLSearchParams();

  if (farmId) {
    params.set("farmId", farmId);
  }

  if (farmCropId) {
    params.set("farmCropId", farmCropId);
  }

  if (startDate) {
    params.set("startDate", startDate);
  }

  if (endDate) {
    params.set("endDate", endDate);
  }

  const queryString = params.toString();

  return apiRequest(
    `/farming-transactions/summary${
      queryString
        ? `?${queryString}`
        : ""
    }`
  );
};


/*
  Get expense category breakdown.
*/
export const getExpenseCategoryBreakdown =
  async ({
    farmId = "",
    farmCropId = "",
    startDate = "",
    endDate = "",
  } = {}) => {
    const params = new URLSearchParams();

    if (farmId) {
      params.set("farmId", farmId);
    }

    if (farmCropId) {
      params.set("farmCropId", farmCropId);
    }

    if (startDate) {
      params.set("startDate", startDate);
    }

    if (endDate) {
      params.set("endDate", endDate);
    }

    const queryString =
      params.toString();

    return apiRequest(
      `/farming-transactions/category-breakdown${
        queryString
          ? `?${queryString}`
          : ""
      }`
    );
  };


/*
  Get farm / crop-wise financial analysis.
*/
export const getFarmCropFinancialAnalysis =
  async ({
    farmId = "",
    farmCropId = "",
    startDate = "",
    endDate = "",
  } = {}) => {
    const params = new URLSearchParams();

    if (farmId) {
      params.set("farmId", farmId);
    }

    if (farmCropId) {
      params.set("farmCropId", farmCropId);
    }

    if (startDate) {
      params.set("startDate", startDate);
    }

    if (endDate) {
      params.set("endDate", endDate);
    }

    const queryString =
      params.toString();

    return apiRequest(
      `/farming-transactions/financial-analysis${
        queryString
          ? `?${queryString}`
          : ""
      }`
    );
  };


/*
  Update an existing farming transaction.
*/
export const updateFarmingTransaction =
  async (
    transactionId,
    data
  ) => {
    if (!transactionId) {
      throw new Error(
        "Transaction ID is required."
      );
    }

    return apiRequest(
      `/farming-transactions/${encodeURIComponent(
        transactionId
      )}`,
      {
        method: "PATCH",
        body: JSON.stringify(data),
      }
    );
  };


/*
  Delete an existing farming transaction.
*/
export const deleteFarmingTransaction =
  async (
    transactionId
  ) => {
    if (!transactionId) {
      throw new Error(
        "Transaction ID is required."
      );
    }

    return apiRequest(
      `/farming-transactions/${encodeURIComponent(
        transactionId
      )}`,
      {
        method: "DELETE",
      }
    );
  };


/* =====================================================
   PEST MANAGEMENT API
===================================================== */

/**
 * Fetch all pests with optional filtering by crop, severity, or search text
 */
export const getPests = async (params = {}) => {
  const query = new URLSearchParams();
  if (params.crop && params.crop !== "all") query.append("crop", params.crop);
  if (params.severity && params.severity !== "all") query.append("severity", params.severity);
  if (params.search && params.search.trim()) query.append("search", params.search.trim());

  const qs = query.toString() ? `?${query.toString()}` : "";
  return apiRequest(`/pests${qs}`);
};

/**
 * Fetch distinct crops available in pest database
 */
export const getPestCrops = async () => {
  return apiRequest("/pests/crops");
};

/**
 * Fetch single pest by ID
 */
export const getPestById = async (id) => {
  if (!id) throw new Error("Pest ID is required.");
  return apiRequest(`/pests/${encodeURIComponent(id)}`);
};

/**
 * Diagnose pest using AI and agronomic database
 */
export const diagnosePestWithAI = async (payload) => {
  return apiRequest("/pests/diagnose-ai", {
    method: "POST",
    body: JSON.stringify(payload),
  });
};

/**
 * Predict pest from an uploaded image file using PyTorch ML vision model
 */
export const predictPestFromImage = async (file) => {
  const formData = new FormData();
  formData.append("image", file);

  const authSession = getAuthSession();
  const token = authSession?.token;

  const headers = {};
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}/pests/predict`, {
    method: "POST",
    headers,
    body: formData,
  });

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error("Invalid response from pest ML service");
  }

  if (!response.ok || !data.success) {
    throw new Error(data.message || `Pest ML prediction failed with status ${response.status}`);
  }

  return data;
};