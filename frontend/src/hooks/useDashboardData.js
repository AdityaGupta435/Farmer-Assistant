import { useEffect, useState } from "react";
import useNetworkStatus from "./useNetworkStatus";

import {
  getFarmerDashboard,
  getFarmerWeather,
  getFarmCrops,
  getCropRecommendations,
  getFertilizerRecommendations,
  getIrrigationRecommendations,
} from "../services/api/api";

import { saveFarmerSession } from "../services/storage/farmerStorage";

const useDashboardData = ({
  farmerId,
  language,
}) => {
  // --------------------------------
  // Network Status
  // --------------------------------

  const {
    isOffline,
  } = useNetworkStatus();

  const offlineMode = isOffline;

  // --------------------------------
  // Dashboard State
  // --------------------------------

  const [dashboard, setDashboard] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [farmCrops, setFarmCrops] = useState({});

  const [selectedFarm, setSelectedFarm] =
    useState(null);

  // --------------------------------
  // Weather State
  // --------------------------------

  const [weather, setWeather] =
    useState(null);

  const [weatherLoading, setWeatherLoading] =
    useState(true);

  const [weatherError, setWeatherError] =
    useState("");

  // --------------------------------
  // Crop Recommendation State
  // --------------------------------

  const [
    cropRecommendations,
    setCropRecommendations,
  ] = useState([]);

  const [
    recommendationLoading,
    setRecommendationLoading,
  ] = useState(false);

  const [
    recommendationError,
    setRecommendationError,
  ] = useState("");

  // --------------------------------
  // Fertilizer Recommendation State
  // --------------------------------

  const [
    fertilizerRecommendations,
    setFertilizerRecommendations,
  ] = useState([]);

  const [
    fertilizerLoading,
    setFertilizerLoading,
  ] = useState(false);

  const [
    fertilizerError,
    setFertilizerError,
  ] = useState("");

  // --------------------------------
  // Irrigation Recommendation State
  // --------------------------------

  const [
    irrigationRecommendations,
    setIrrigationRecommendations,
  ] = useState([]);

  const [
    irrigationLoading,
    setIrrigationLoading,
  ] = useState(false);

  const [
    irrigationError,
    setIrrigationError,
  ] = useState("");

  // ================================================
  // Dashboard
  // ================================================

  useEffect(() => {
    const loadDashboard = async () => {
      if (!farmerId) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const result =
          await getFarmerDashboard(farmerId);

        // --------------------------------
        // Dashboard Data
        // --------------------------------

        setDashboard(result.data);

        const farms =
          result.data?.farms || [];

        // --------------------------------
        // Farm Crops
        // --------------------------------

        const cropResults =
          await Promise.all(
            farms.map(async (farm) => {
              try {
                const cropResult =
                  await getFarmCrops(
                    farm._id
                  );

                return {
                  farmId: farm._id,
                  crops:
                    cropResult.data || [],
                };
              } catch (error) {
                console.error(
                  `Failed to load crops for farm ${farm._id}:`,
                  error
                );

                return {
                  farmId: farm._id,
                  crops: [],
                };
              }
            })
          );

        const cropMap = {};

        cropResults.forEach((item) => {
          cropMap[item.farmId] =
            item.crops;
        });

        setFarmCrops(cropMap);

        // --------------------------------
        // Save Farmer Session
        // --------------------------------

        if (result.data?.farmer) {
          saveFarmerSession(
            result.data.farmer
          );
        }

      } catch (error) {
        console.error(
          "Dashboard loading error:",
          error
        );

        setError(
          "किसान की जानकारी लोड नहीं हो सकी।"
        );
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, [farmerId]);

  // ================================================
  // Default Selected Farm
  // ================================================

  useEffect(() => {
    if (
      dashboard?.farms?.length > 0
    ) {
      setSelectedFarm(
        dashboard.farms[0]
      );
    }
  }, [dashboard]);

  // ================================================
  // Weather
  // ================================================

  useEffect(() => {
    const loadWeather = async () => {
      if (!selectedFarm) {
        setWeatherLoading(false);
        return;
      }

      try {
        setWeatherLoading(true);
        setWeatherError("");

        const latitude =
          selectedFarm.location?.latitude;

        const longitude =
          selectedFarm.location?.longitude;

        if (
          latitude === undefined ||
          longitude === undefined
        ) {
          setWeatherError(
            "इस खेत की location उपलब्ध नहीं है।"
          );

          return;
        }

        const result =
          await getFarmerWeather(
            latitude,
            longitude,
            language,
            selectedFarm?.soilType,
            selectedFarm?.waterSource,
            selectedFarm?.crop
          );

        setWeather(result);

      } catch (error) {
        console.error(
          "Weather loading error:",
          error
        );

        setWeatherError(
          "मौसम की जानकारी उपलब्ध नहीं है।"
        );
      } finally {
        setWeatherLoading(false);
      }
    };

    loadWeather();
  }, [selectedFarm, language]);

  // ================================================
  // Crop Recommendations
  // ================================================

  useEffect(() => {
    if (!selectedFarm) {
      setCropRecommendations([]);
      return;
    }

    const loadCropRecommendations =
      async () => {
        try {
          setRecommendationLoading(
            true
          );

          setRecommendationError("");

          // --------------------------------
          // Soil
          // --------------------------------

          const soilType =
            selectedFarm.soilType;

          // --------------------------------
          // Region
          // --------------------------------

          const region =
            selectedFarm.location?.state ||
            "Maharashtra";

          // --------------------------------
          // Water Availability
          // --------------------------------

          let waterAvailability =
            "medium";

          if (
            selectedFarm.waterSource ===
              "borewell" ||
            selectedFarm.waterSource ===
              "well" ||
            selectedFarm.waterSource ===
              "canal" ||
            selectedFarm.waterSource ===
              "river"
          ) {
            waterAvailability = "high";
          }

          if (
            selectedFarm.waterSource ===
            "rain"
          ) {
            waterAvailability = "low";
          }

          // --------------------------------
          // Season
          // --------------------------------

          const month =
            new Date().getMonth() + 1;

          let season;

          if (
            month >= 6 &&
            month <= 10
          ) {
            season = "kharif";
          } else if (
            month >= 11 ||
            month <= 2
          ) {
            season = "rabi";
          } else {
            season = "zaid";
          }

          // --------------------------------
          // API / Offline Cache Request
          // --------------------------------

          const result =
            await getCropRecommendations({
              soilType,
              season,
              waterAvailability,
              region,
            });

          setCropRecommendations(
            result.data || []
          );

        } catch (error) {
          console.error(
            "Crop recommendation loading error:",
            error
          );

          setRecommendationError(
            "फसल की सलाह उपलब्ध नहीं हो सकी।"
          );

          setCropRecommendations([]);
        } finally {
          setRecommendationLoading(
            false
          );
        }
      };

    loadCropRecommendations();
  }, [selectedFarm]);

  // ================================================
  // Fertilizer Recommendations
  // ================================================

  useEffect(() => {
    if (!selectedFarm) {
      setFertilizerRecommendations([]);
      return;
    }

    const loadFertilizerRecommendations =
      async () => {
        try {
          setFertilizerLoading(true);
          setFertilizerError("");

          // --------------------------------
          // Soil
          // --------------------------------

          const soilType =
            selectedFarm.soilType;

          if (!soilType) {
            setFertilizerRecommendations([]);
            setFertilizerLoading(false);
            return;
          }

          // --------------------------------
          // Farm Crops
          // --------------------------------

          const farmCropList =
            farmCrops[selectedFarm._id] || [];

          const activeCrop =
            farmCropList[0];

          const cropName =
            activeCrop?.crop?.name;

          if (!cropName) {
            setFertilizerRecommendations([]);
            setFertilizerLoading(false);
            return;
          }

          // --------------------------------
          // API / Offline Cache Request
          // --------------------------------

          const result =
            await getFertilizerRecommendations({
              crop: cropName,
              soilType,
            });

          setFertilizerRecommendations(
            result.data || []
          );

        } catch (error) {
          console.error(
            "Fertilizer recommendation loading error:",
            error
          );

          setFertilizerError(
            language === "hi"
              ? "उर्वरक की सलाह उपलब्ध नहीं हो सकी।"
              : "Fertilizer recommendations could not be loaded."
          );

          setFertilizerRecommendations([]);

        } finally {
          setFertilizerLoading(false);
        }
      };

    loadFertilizerRecommendations();

  }, [
    selectedFarm,
    farmCrops,
    language,
  ]);

  // ================================================
  // Irrigation Recommendations
  // ================================================

  useEffect(() => {
    if (!selectedFarm) {
      setIrrigationRecommendations([]);
      return;
    }

    const loadIrrigationRecommendations =
      async () => {
        try {
          setIrrigationLoading(true);
          setIrrigationError("");

          // --------------------------------
          // Soil
          // --------------------------------

          const soilType =
            selectedFarm.soilType;

          if (!soilType) {
            setIrrigationRecommendations([]);
            return;
          }

          // --------------------------------
          // Water Availability
          // --------------------------------

          let waterAvailability =
            "medium";

          if (
            selectedFarm.waterSource ===
              "borewell" ||
            selectedFarm.waterSource ===
              "well" ||
            selectedFarm.waterSource ===
              "canal" ||
            selectedFarm.waterSource ===
              "river"
          ) {
            waterAvailability = "high";
          }

          if (
            selectedFarm.waterSource ===
            "rain"
          ) {
            waterAvailability = "low";
          }

          // --------------------------------
          // Season
          // --------------------------------

          const month =
            new Date().getMonth() + 1;

          let season;

          if (
            month >= 6 &&
            month <= 10
          ) {
            season = "kharif";
          } else if (
            month >= 11 ||
            month <= 2
          ) {
            season = "rabi";
          } else {
            season = "zaid";
          }

          // --------------------------------
          // API / Offline Cache Request
          // --------------------------------

          const result =
            await getIrrigationRecommendations({
              soilType,
              waterAvailability,
              season,
            });

          setIrrigationRecommendations(
            result.data || []
          );

        } catch (error) {
          console.error(
            "Irrigation recommendation loading error:",
            error
          );

          setIrrigationError(
            language === "hi"
              ? "सिंचाई की सलाह उपलब्ध नहीं हो सकी।"
              : "Irrigation recommendations could not be loaded."
          );

          setIrrigationRecommendations([]);

        } finally {
          setIrrigationLoading(false);
        }
      };

    loadIrrigationRecommendations();

  }, [
    selectedFarm,
    language,
  ]);

  // ================================================
  // Return
  // ================================================

  return {
    dashboard,
    loading,
    error,

    farmCrops,

    offlineMode,

    selectedFarm,
    setSelectedFarm,

    weather,
    weatherLoading,
    weatherError,

    cropRecommendations,
    recommendationLoading,
    recommendationError,

    fertilizerRecommendations,
    fertilizerLoading,
    fertilizerError,

    irrigationRecommendations,
    irrigationLoading,
    irrigationError,
  };
};

export default useDashboardData;