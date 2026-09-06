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
} from "../storage/offlineStorage";

const API_BASE_URL = "http://localhost:5000/api";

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

export const getFarmer = (
  farmerId
) => {
  return apiRequest(
    `/farmers/${farmerId}`
  );
};

/* =========================
   FARMER PROFILE
========================= */

export const updateFarmer = async (
  farmerId,
  data
) => {
  return apiRequest(
    `/farmers/${farmerId}`,
    {
      method: "PUT",

      body: JSON.stringify(
        data
      ),
    }
  );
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

      body: JSON.stringify(
        data
      ),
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

export const getFarmerFarms = (
  farmerId
) => {
  return apiRequest(
    `/farms/farmer/${farmerId}`
  );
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

/* =========================
   FARM CROPS
========================= */

export const getFarmCrops = async (
  farmId
) => {
  try {
    const result =
      await apiRequest(
        `/farm-crops/farm/${encodeURIComponent(
          farmId
        )}`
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
    console.warn(
      `Farm crops API unavailable for ${farmId}. Trying offline cache...`
    );

    try {
      const cachedData =
        await getFarmCropsOffline(
          farmId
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
        "Offline farm crops cache error:",
        cacheError
      );
    }

    throw error;
  }
};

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