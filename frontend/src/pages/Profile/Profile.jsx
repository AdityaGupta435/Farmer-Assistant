import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useLanguage } from "../../context/LanguageContext";
import { getAuthSession } from "../../services/storage/authStorage";

import {
  getFarmer,
  updateFarmer,
  getFarmerFarms,
  getFarmCrops,
  createFarm,
  updateFarm,
  deleteFarm,
  getCrops,
  createFarmCrop,
  updateFarmCrop,
  deleteFarmCrop,
} from "../../services/api/api";

import AppLayout from "../../components/layout/AppLayout";

import "./Profile.css";


const EMPTY_FARM = {
  farmName: "",
  area: "",
  unit: "acre",
  soilType: "black",
  waterSource: "borewell",
  village: "",
  district: "",
  state: "",
  latitude: "",
  longitude: "",
};

const EMPTY_CROP = {
  farmId: "",
  cropId: "",
  season: "kharif",
  areaValue: "",
  areaUnit: "acre",
  sowingDate: "",
  status: "growing",
  notes: "",
};

const Profile = () => {
  const navigate = useNavigate();

  const { language } = useLanguage();

  const authSession = getAuthSession();

  const farmerId = authSession?.user?.id;

  const isHindi = language === "hi";

  /* =====================================================
     FARMER / FARM STATE
  ===================================================== */

  const [farmer, setFarmer] = useState(null);

  const [farms, setFarms] = useState([]);

  const [isOfflineData, setIsOfflineData] = useState(false);

  const [loading, setLoading] = useState(true);

  const [savingProfile, setSavingProfile] = useState(false);

  const [savingFarm, setSavingFarm] = useState(false);

  const [deletingFarmId, setDeletingFarmId] = useState(null);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  /* =====================================================
     PROFILE FORM
  ===================================================== */

  const [profileForm, setProfileForm] = useState({
    name: "",
    phone: "",
    language: "hi",
    farmerType: "farmer",
    socialCategory: "general",
  });

  /* =====================================================
     FARM FORM
  ===================================================== */

  const [farmForm, setFarmForm] = useState(EMPTY_FARM);

  const [editingFarmId, setEditingFarmId] = useState(null);

  const [showFarmForm, setShowFarmForm] = useState(false);

  /* =====================================================
     CROP STATE
  ===================================================== */

  const [crops, setCrops] = useState([]);

  const [farmCrops, setFarmCrops] = useState({});

  const [cropLoading, setCropLoading] = useState(false);

  const [cropSaving, setCropSaving] = useState(false);

  const [deletingCropId, setDeletingCropId] = useState(null);

  const [cropForm, setCropForm] = useState(EMPTY_CROP);

  const [editingCropId, setEditingCropId] = useState(null);

  const [cropFormFarmId, setCropFormFarmId] = useState(null);

  /* =====================================================
     LOAD FARMER + FARMS
  ===================================================== */

  const loadProfile = async () => {
    if (!farmerId) {
      setError(
        isHindi
          ? "कृपया पहले लॉगिन करें।"
          : "Please login first."
      );

      setLoading(false);

      return;
    }

    try {
      setLoading(true);

      setError("");

      const [
        farmerResult,
        farmsResult,
      ] = await Promise.all([
        getFarmer(farmerId),
        getFarmerFarms(farmerId),
      ]);

      const farmerData =
        farmerResult?.data;

      const farmData =
        Array.isArray(farmsResult?.data)
          ? farmsResult.data
          : [];

      setFarmer(farmerData);

      setFarms(farmData);

      setIsOfflineData(
        Boolean(
          farmerResult?.offline ||
            farmsResult?.offline
        )
      );

      setProfileForm({
        name:
          farmerData?.name || "",

        phone:
          farmerData?.phone || "",

        language:
          farmerData?.language || "hi",

        farmerType:
          farmerData?.farmerType ||
          "farmer",

        socialCategory:
          farmerData?.socialCategory ||
          "general",
      });
    } catch (loadError) {
      console.error(
        "Profile loading error:",
        loadError
      );

      setError(
        loadError.message ||
          (
            isHindi
              ? "प्रोफाइल लोड नहीं हो सकी।"
              : "Unable to load profile."
          )
      );
    } finally {
      setLoading(false);
    }
  };

  /* =====================================================
     LOAD CROP MASTER LIST
  ===================================================== */

  const loadCropCatalog = async () => {
    try {
      const result = await getCrops();

      const cropList =
        Array.isArray(result?.data)
          ? result.data
          : Array.isArray(result)
            ? result
            : [];

      setCrops(cropList);
    } catch (cropCatalogError) {
      console.error(
        "Crop catalog loading error:",
        cropCatalogError
      );

      setCrops([]);
    }
  };

  /* =====================================================
     LOAD CROPS FOR ALL FARMS
  ===================================================== */

  const loadFarmCrops = async (
    farmList
  ) => {
    if (
      !Array.isArray(farmList) ||
      farmList.length === 0
    ) {
      setFarmCrops({});

      return;
    }

    setCropLoading(true);

    try {
      const results =
        await Promise.all(
          farmList.map(
            async (farm) => {
              try {
                const result =
                  await getFarmCrops(
                    farm._id
                  );

                return {
                  farmId: farm._id,

                  crops:
                    Array.isArray(
                      result?.data
                    )
                      ? result.data
                      : [],
                };
              } catch (cropLoadError) {
                console.warn(
                  `Failed to load crops for farm ${farm._id}:`,
                  cropLoadError
                );

                return {
                  farmId: farm._id,
                  crops: [],
                };
              }
            }
          )
        );

      const cropMap = {};

      results.forEach(
        ({
          farmId,
          crops: farmCropList,
        }) => {
          cropMap[farmId] =
            farmCropList;
        }
      );

      setFarmCrops(cropMap);
    } finally {
      setCropLoading(false);
    }
  };

  /* =====================================================
     INITIAL LOAD
  ===================================================== */

  useEffect(() => {
    loadProfile();
  }, [farmerId]);

  useEffect(() => {
    loadCropCatalog();
  }, []);

  useEffect(() => {
    loadFarmCrops(farms);
  }, [farms]);

  /* =====================================================
     PROFILE FORM
  ===================================================== */

  const handleProfileChange = (
    event
  ) => {
    const {
      name,
      value,
    } = event.target;

    setProfileForm(
      (previous) => ({
        ...previous,
        [name]: value,
      })
    );
  };

  const handleProfileSubmit =
    async (event) => {
      event.preventDefault();

      setError("");

      setSuccess("");

      if (
        !profileForm.name.trim()
      ) {
        setError(
          isHindi
            ? "नाम दर्ज करें।"
            : "Enter your name."
        );

        return;
      }

      try {
        setSavingProfile(true);

        const result =
          await updateFarmer(
            farmerId,
            {
              name:
                profileForm.name.trim(),

              phone:
                profileForm.phone.trim(),

              language:
                profileForm.language,

              farmerType:
                profileForm.farmerType,

              socialCategory:
                profileForm.socialCategory,
            }
          );

        const updatedFarmer =
          result?.data;

        setFarmer(
          updatedFarmer
        );

        setProfileForm({
          name:
            updatedFarmer?.name ||
            "",

          phone:
            updatedFarmer?.phone ||
            "",

          language:
            updatedFarmer?.language ||
            "hi",

          farmerType:
            updatedFarmer?.farmerType ||
            "farmer",

          socialCategory:
            updatedFarmer?.socialCategory ||
            "general",
        });

        setSuccess(
          isHindi
            ? "प्रोफाइल सफलतापूर्वक अपडेट हो गई।"
            : "Profile updated successfully."
        );
      } catch (saveError) {
        console.error(
          "Profile update error:",
          saveError
        );

        setError(
          saveError.message ||
            (
              isHindi
                ? "प्रोफाइल अपडेट नहीं हो सकी।"
                : "Unable to update profile."
            )
        );
      } finally {
        setSavingProfile(false);
      }
    };

  /* =====================================================
     FARM FORM
  ===================================================== */

  const resetFarmForm = () => {
    setFarmForm({
      ...EMPTY_FARM,
    });

    setEditingFarmId(null);

    setShowFarmForm(false);
  };

  const handleFarmChange = (
    event
  ) => {
    const {
      name,
      value,
    } = event.target;

    setFarmForm(
      (previous) => ({
        ...previous,
        [name]: value,
      })
    );
  };

  const startEditFarm = (
    farm
  ) => {
    setError("");

    setSuccess("");

    setEditingFarmId(
      farm._id
    );

    setFarmForm({
      farmName:
        farm.farmName || "",

      area:
        farm.area?.value ?? "",

      unit:
        farm.area?.unit ||
        "acre",

      soilType:
        farm.soilType ||
        "black",

      waterSource:
        farm.waterSource ||
        "borewell",

      village:
        farm.location?.village ||
        "",

      district:
        farm.location?.district ||
        "",

      state:
        farm.location?.state ||
        "",

      latitude:
        farm.location?.latitude ??
        "",

      longitude:
        farm.location?.longitude ??
        "",
    });

    setShowFarmForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleFarmSubmit =
    async (event) => {
      event.preventDefault();

      setError("");

      setSuccess("");

      const numericArea =
        Number(farmForm.area);

      if (
        !farmForm.farmName.trim()
      ) {
        setError(
          isHindi
            ? "खेत का नाम दर्ज करें।"
            : "Enter the farm name."
        );

        return;
      }

      if (
        !Number.isFinite(
          numericArea
        ) ||
        numericArea <= 0
      ) {
        setError(
          isHindi
            ? "खेत का क्षेत्रफल सही दर्ज करें।"
            : "Enter a valid farm area."
        );

        return;
      }

      const location = {};

      if (
        farmForm.village.trim()
      ) {
        location.village =
          farmForm.village.trim();
      }

      if (
        farmForm.district.trim()
      ) {
        location.district =
          farmForm.district.trim();
      }

      if (
        farmForm.state.trim()
      ) {
        location.state =
          farmForm.state.trim();
      }

      if (
        farmForm.latitude !== ""
      ) {
        location.latitude =
          Number(
            farmForm.latitude
          );
      }

      if (
        farmForm.longitude !== ""
      ) {
        location.longitude =
          Number(
            farmForm.longitude
          );
      }

      const payload = {
        farmName:
          farmForm.farmName.trim(),

        area:
          numericArea,

        unit:
          farmForm.unit,

        soilType:
          farmForm.soilType,

        waterSource:
          farmForm.waterSource,

        location,
      };

      try {
        setSavingFarm(true);

        let result;

        if (editingFarmId) {
          result =
            await updateFarm(
              editingFarmId,
              payload
            );
        } else {
          result =
            await createFarm(
              farmerId,
              payload
            );
        }

        const updatedFarm =
          result?.data;

        if (editingFarmId) {
          setFarms(
            (previous) =>
              previous.map(
                (farm) =>
                  farm._id ===
                  editingFarmId
                    ? updatedFarm
                    : farm
              )
          );

          setSuccess(
            isHindi
              ? "खेत की जानकारी अपडेट हो गई।"
              : "Farm updated successfully."
          );
        } else {
          setFarms(
            (previous) => [
              updatedFarm,
              ...previous,
            ]
          );

          setSuccess(
            isHindi
              ? "नया खेत सफलतापूर्वक जोड़ा गया।"
              : "Farm added successfully."
          );
        }

        resetFarmForm();
      } catch (farmError) {
        console.error(
          "Farm save error:",
          farmError
        );

        setError(
          farmError.message ||
            (
              isHindi
                ? "खेत की जानकारी सेव नहीं हो सकी।"
                : "Unable to save farm."
            )
        );
      } finally {
        setSavingFarm(false);
      }
    };

  /* =====================================================
     DELETE FARM
  ===================================================== */

  const handleDeleteFarm =
    async (farmId) => {
      const confirmed =
        window.confirm(
          isHindi
            ? "क्या आप इस खेत को हटाना चाहते हैं?"
            : "Do you want to delete this farm?"
        );

      if (!confirmed) {
        return;
      }

      setError("");

      setSuccess("");

      try {
        setDeletingFarmId(
          farmId
        );

        await deleteFarm(
          farmId
        );

        setFarms(
          (previous) =>
            previous.filter(
              (farm) =>
                farm._id !==
                farmId
            )
        );

        if (
          editingFarmId ===
          farmId
        ) {
          resetFarmForm();
        }

        setFarmCrops(
          (previous) => {
            const next = {
              ...previous,
            };

            delete next[farmId];

            return next;
          }
        );

        setSuccess(
          isHindi
            ? "खेत सफलतापूर्वक हटा दिया गया।"
            : "Farm deleted successfully."
        );
      } catch (deleteError) {
        console.error(
          "Farm delete error:",
          deleteError
        );

        setError(
          deleteError.message ||
            (
              isHindi
                ? "खेत हटाया नहीं जा सका।"
                : "Unable to delete farm."
            )
        );
      } finally {
        setDeletingFarmId(
          null
        );
      }
    };

  /* =====================================================
     CROP FORM
  ===================================================== */

  const openAddCrop = (
    farmId
  ) => {
    setError("");

    setSuccess("");

    setEditingCropId(null);

    setCropFormFarmId(
      farmId
    );

    setCropForm({
      ...EMPTY_CROP,
      farmId,
    });
  };

  const resetCropForm = () => {
    setCropForm({
      ...EMPTY_CROP,
    });

    setEditingCropId(null);

    setCropFormFarmId(null);
  };

  const handleCropChange = (
    event
  ) => {
    const {
      name,
      value,
    } = event.target;

    setCropForm(
      (previous) => ({
        ...previous,
        [name]: value,
      })
    );
  };

  const startEditCrop = (
    farmId,
    farmCrop
  ) => {
    setError("");

    setSuccess("");

    setEditingCropId(
      farmCrop._id
    );

    setCropFormFarmId(
      farmId
    );

    setCropForm({
      farmId,

      cropId:
        farmCrop.crop?._id ||
        farmCrop.cropId ||
        "",

      season:
        farmCrop.season ||
        "kharif",

      areaValue:
        farmCrop.area?.value ??
        "",

      areaUnit:
        farmCrop.area?.unit ||
        "acre",

      sowingDate:
        farmCrop.sowingDate
          ? new Date(
              farmCrop.sowingDate
            )
              .toISOString()
              .slice(0, 10)
          : "",

      status:
        farmCrop.status ||
        "growing",

      notes:
        farmCrop.notes ||
        "",
    });
  };

  /* =====================================================
     REFRESH CROPS
  ===================================================== */

  const refreshFarmCrops =
    async () => {
      await loadFarmCrops(
        farms
      );
    };

  /* =====================================================
     ADD / UPDATE CROP
  ===================================================== */

  const handleCropSubmit = async (event) => {
  event.preventDefault();

  setError("");
  setSuccess("");

  const areaValue = Number(cropForm.areaValue);

  /* =========================
     REQUIRED VALIDATION
  ========================= */

  if (!cropForm.farmId) {
    setError(
      isHindi
        ? "खेत की जानकारी नहीं मिली।"
        : "Farm information is missing."
    );

    return;
  }

  if (!cropForm.cropId) {
    setError(
      isHindi
        ? "फसल चुनें।"
        : "Please select a crop."
    );

    return;
  }

  if (!cropForm.sowingDate) {
    setError(
      isHindi
        ? "बुवाई की तारीख दर्ज करें।"
        : "Please select the sowing date."
    );

    return;
  }

  /* =========================
     AREA VALIDATION
  ========================= */

  if (
    cropForm.areaValue !== "" &&
    (
      !Number.isFinite(areaValue) ||
      areaValue <= 0
    )
  ) {
    setError(
      isHindi
        ? "फसल का क्षेत्रफल सही दर्ज करें।"
        : "Enter a valid crop area."
    );

    return;
  }

  /* =========================
     PAYLOAD
  ========================= */

  const payload = {
    farmId: cropForm.farmId,
    cropId: cropForm.cropId,
    season: cropForm.season,
    sowingDate: cropForm.sowingDate,
    status: cropForm.status,
    notes: cropForm.notes.trim(),
  };

  if (cropForm.areaValue !== "") {
    payload.area = {
      value: areaValue,
      unit: cropForm.areaUnit,
    };
  }

  try {
    setCropSaving(true);

    if (editingCropId) {
      await updateFarmCrop(
        editingCropId,
        payload
      );

      setSuccess(
        isHindi
          ? "फसल की जानकारी अपडेट हो गई।"
          : "Crop updated successfully."
      );
    } else {
      await createFarmCrop(
        payload
      );

      setSuccess(
        isHindi
          ? "फसल खेत में सफलतापूर्वक जोड़ दी गई।"
          : "Crop added to the farm successfully."
      );
    }

    await refreshFarmCrops();

    resetCropForm();

  } catch (cropError) {
    console.error(
      "Farm crop save error:",
      cropError
    );

    setError(
      cropError.message ||
        (
          isHindi
            ? "फसल सेव नहीं हो सकी।"
            : "Unable to save crop."
        )
    );

  } finally {
    setCropSaving(false);
  }
};

  /* =====================================================
     DELETE CROP
  ===================================================== */

  const handleDeleteCrop =
    async (
      farmCropId
    ) => {
      const confirmed =
        window.confirm(
          isHindi
            ? "क्या आप इस फसल को हटाना चाहते हैं?"
            : "Do you want to remove this crop from the farm?"
        );

      if (!confirmed) {
        return;
      }

      setError("");

      setSuccess("");

      try {
        setDeletingCropId(
          farmCropId
        );

        await deleteFarmCrop(
          farmCropId
        );

        await refreshFarmCrops();

        setSuccess(
          isHindi
            ? "फसल खेत से हटा दी गई।"
            : "Crop removed from the farm."
        );
      } catch (cropDeleteError) {
        console.error(
          "Farm crop delete error:",
          cropDeleteError
        );

        setError(
          cropDeleteError.message ||
            (
              isHindi
                ? "फसल हटाई नहीं जा सकी।"
                : "Unable to remove crop."
            )
        );
      } finally {
        setDeletingCropId(
          null
        );
      }
    };

  /* =====================================================
     INVALID SESSION
  ===================================================== */

  if (!farmerId) {
    return (
      <main className="profile-page">
        <section className="profile-message-card">

          <div className="profile-message-icon">
            🔐
          </div>

          <h2>
            {isHindi
              ? "लॉगिन आवश्यक है"
              : "Login required"}
          </h2>

          <button
            type="button"
            onClick={() =>
              navigate("/login")
            }
          >
            {isHindi
              ? "लॉगिन करें"
              : "Login"}
          </button>

        </section>
      </main>
    );
  }

  /* =====================================================
     LOADING
  ===================================================== */

  if (loading) {
    return (
      <main className="profile-page">

        <section className="profile-message-card">

          <div className="profile-message-icon">
            🌾
          </div>

          <h2>
            {isHindi
              ? "प्रोफाइल लोड हो रही है..."
              : "Loading profile..."}
          </h2>

        </section>

      </main>
    );
  }

  /* =====================================================
     MAIN UI
  ===================================================== */

  return (
    <AppLayout pageTitle={isHindi ? "प्रोफ़ाइल" : "Profile"}>
    <main className="profile-page">

      <div className="profile-container">

        {/* =================================================
            HEADER
        ================================================= */}

        <header className="profile-header">

          <button
            type="button"
            className="back-button"
            onClick={() =>
              navigate("/dashboard")
            }
          >
            ←{" "}
            {isHindi
              ? "डैशबोर्ड"
              : "Dashboard"}
          </button>

          <div className="profile-heading">

            <div className="profile-avatar">
              👨‍🌾
            </div>

            <div>

              <p>
                {isHindi
                  ? "किसान प्रोफाइल"
                  : "Farmer Profile"}
              </p>

              <h1>
                {farmer?.name}
              </h1>

            </div>

          </div>

        </header>


        {/* =================================================
            OFFLINE NOTICE
        ================================================= */}

        {isOfflineData && (
          <div
            className="profile-alert profile-alert-offline"
            role="status"
          >
            📡{" "}
            {isHindi
              ? "इंटरनेट उपलब्ध नहीं है। दिखाई जा रही जानकारी आखिरी बार सेव किए गए डेटा से है। बदलाव करने के लिए इंटरनेट कनेक्शन चाहिए।"
              : "Internet is unavailable. Information is shown from the last saved offline data. An internet connection is required to make changes."}
          </div>
        )}


        {/* =================================================
            ERROR
        ================================================= */}

        {error && (
          <div
            className="profile-alert profile-alert-error"
            role="alert"
          >
            ⚠️ {error}
          </div>
        )}


        {/* =================================================
            SUCCESS
        ================================================= */}

        {success && (
          <div
            className="profile-alert profile-alert-success"
            role="status"
          >
            ✓ {success}
          </div>
        )}


        <div className="profile-grid">

          {/* =================================================
              PERSONAL INFORMATION
          ================================================= */}

          <section className="profile-card">

            <div className="profile-card-header">

              <div>

                <span className="profile-card-icon">
                  👤
                </span>

                <div>

                  <h2>
                    {isHindi
                      ? "व्यक्तिगत जानकारी"
                      : "Personal Information"}
                  </h2>

                  <p>
                    {isHindi
                      ? "अपनी प्रोफाइल जानकारी अपडेट करें"
                      : "Update your personal information"}
                  </p>

                </div>

              </div>

            </div>


            <form
              className="profile-form"
              onSubmit={
                handleProfileSubmit
              }
            >

              {/* Name */}

              <div className="profile-form-group">

                <label htmlFor="profile-name">
                  {isHindi
                    ? "पूरा नाम"
                    : "Full Name"}
                </label>

                <input
                  id="profile-name"
                  name="name"
                  value={
                    profileForm.name
                  }
                  onChange={
                    handleProfileChange
                  }
                  autoComplete="name"
                />

              </div>


              {/* Phone */}

              <div className="profile-form-group">

                <label htmlFor="profile-phone">
                  {isHindi
                    ? "मोबाइल नंबर"
                    : "Mobile Number"}
                </label>

                <input
                  id="profile-phone"
                  name="phone"
                  type="tel"
                  value={
                    profileForm.phone
                  }
                  onChange={
                    handleProfileChange
                  }
                  autoComplete="tel"
                  inputMode="numeric"
                />

              </div>


              {/* Language */}

              <div className="profile-form-group">

                <label htmlFor="profile-language">
                  {isHindi
                    ? "भाषा"
                    : "Language"}
                </label>

                <select
                  id="profile-language"
                  name="language"
                  value={
                    profileForm.language
                  }
                  onChange={
                    handleProfileChange
                  }
                >
                  <option value="hi">
                    हिंदी
                  </option>

                  <option value="en">
                    English
                  </option>

                </select>

              </div>


              {/* Farmer Type */}

              <div className="profile-form-group">

                <label htmlFor="profile-farmer-type">
                  {isHindi
                    ? "किसान प्रकार"
                    : "Farmer Type"}
                </label>

                <select
                  id="profile-farmer-type"
                  name="farmerType"
                  value={
                    profileForm.farmerType
                  }
                  onChange={
                    handleProfileChange
                  }
                >

                  <option value="farmer">
                    {isHindi
                      ? "किसान"
                      : "Farmer"}
                  </option>

                  <option value="landholding_farmer_family">
                    {isHindi
                      ? "भूमिधारी किसान परिवार"
                      : "Landholding Farmer Family"}
                  </option>

                  <option value="small_farmer">
                    {isHindi
                      ? "छोटा किसान"
                      : "Small Farmer"}
                  </option>

                  <option value="marginal_farmer">
                    {isHindi
                      ? "सीमांत किसान"
                      : "Marginal Farmer"}
                  </option>

                  <option value="tenant_farmer">
                    {isHindi
                      ? "किरायेदार किसान"
                      : "Tenant Farmer"}
                  </option>

                  <option value="sharecropper">
                    {isHindi
                      ? "बटाईदार किसान"
                      : "Sharecropper"}
                  </option>

                  <option value="loanee_farmer">
                    {isHindi
                      ? "ऋणी किसान"
                      : "Loanee Farmer"}
                  </option>

                  <option value="non_loanee_farmer">
                    {isHindi
                      ? "गैर-ऋणी किसान"
                      : "Non-Loanee Farmer"}
                  </option>

                  <option value="farmer_group">
                    {isHindi
                      ? "किसान समूह"
                      : "Farmer Group"}
                  </option>

                  <option value="fpo">
                    FPO
                  </option>

                  <option value="cooperative">
                    {isHindi
                      ? "सहकारी संस्था"
                      : "Cooperative"}
                  </option>

                  <option value="entrepreneur">
                    {isHindi
                      ? "उद्यमी"
                      : "Entrepreneur"}
                  </option>

                  <option value="startup">
                    Startup
                  </option>

                  <option value="other">
                    {isHindi
                      ? "अन्य"
                      : "Other"}
                  </option>

                </select>

              </div>


              {/* Social Category */}

              <div className="profile-form-group">

                <label htmlFor="profile-social-category">
                  {isHindi
                    ? "सामाजिक श्रेणी"
                    : "Social Category"}
                </label>

                <select
                  id="profile-social-category"
                  name="socialCategory"
                  value={
                    profileForm.socialCategory
                  }
                  onChange={
                    handleProfileChange
                  }
                >

                  <option value="general">
                    {isHindi
                      ? "सामान्य"
                      : "General"}
                  </option>

                  <option value="sc">
                    SC
                  </option>

                  <option value="st">
                    ST
                  </option>

                  <option value="obc">
                    OBC
                  </option>

                  <option value="other">
                    {isHindi
                      ? "अन्य"
                      : "Other"}
                  </option>

                </select>

              </div>


              <button
                className="primary-button"
                type="submit"
                disabled={
                  savingProfile ||
                  isOfflineData
                }
              >
                {savingProfile
                  ? isHindi
                    ? "सेव हो रहा है..."
                    : "Saving..."
                  : isHindi
                    ? "प्रोफाइल सेव करें"
                    : "Save Profile"}
              </button>

            </form>

          </section>


          {/* =================================================
              FARM MANAGEMENT
          ================================================= */}

          <section className="profile-card farm-management-card">

            <div className="profile-card-header">

              <div>

                <span className="profile-card-icon">
                  🌾
                </span>

                <div>

                  <h2>
                    {isHindi
                      ? "मेरे खेत"
                      : "My Farms"}
                  </h2>

                  <p>
                    {isHindi
                      ? `${farms.length} खेत दर्ज हैं`
                      : `${farms.length} farm${farms.length === 1 ? "" : "s"} registered`}
                  </p>

                </div>

              </div>


              <button
                type="button"
                className="add-farm-button"
                disabled={
                  isOfflineData
                }
                onClick={() => {

                  setError("");

                  setSuccess("");

                  setEditingFarmId(
                    null
                  );

                  setFarmForm({
                    ...EMPTY_FARM,
                  });

                  setShowFarmForm(
                    (previous) =>
                      !previous
                  );

                }}
              >
                +

                <span>
                  {isHindi
                    ? "नया खेत"
                    : "Add Farm"}
                </span>

              </button>

            </div>


            {/* =================================================
                FARM FORM
            ================================================= */}

            {showFarmForm && (

              <form
                className="farm-form"
                onSubmit={
                  handleFarmSubmit
                }
              >

                <div className="farm-form-title">

                  <h3>
                    {editingFarmId
                      ? isHindi
                        ? "खेत की जानकारी बदलें"
                        : "Edit Farm"
                      : isHindi
                        ? "नया खेत जोड़ें"
                        : "Add New Farm"}
                  </h3>

                  <button
                    type="button"
                    className="close-form-button"
                    onClick={
                      resetFarmForm
                    }
                  >
                    ×
                  </button>

                </div>


                <div className="farm-form-grid">

                  <div className="profile-form-group full">

                    <label htmlFor="farm-name">
                      {isHindi
                        ? "खेत का नाम"
                        : "Farm Name"}
                    </label>

                    <input
                      id="farm-name"
                      name="farmName"
                      value={
                        farmForm.farmName
                      }
                      onChange={
                        handleFarmChange
                      }
                      placeholder={
                        isHindi
                          ? "जैसे - मेरा मुख्य खेत"
                          : "e.g. My Main Farm"
                      }
                    />

                  </div>


                  <div className="profile-form-group">

                    <label htmlFor="farm-area">
                      {isHindi
                        ? "क्षेत्रफल"
                        : "Area"}
                    </label>

                    <input
                      id="farm-area"
                      name="area"
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={
                        farmForm.area
                      }
                      onChange={
                        handleFarmChange
                      }
                    />

                  </div>


                  <div className="profile-form-group">

                    <label htmlFor="farm-unit">
                      {isHindi
                        ? "इकाई"
                        : "Unit"}
                    </label>

                    <select
                      id="farm-unit"
                      name="unit"
                      value={
                        farmForm.unit
                      }
                      onChange={
                        handleFarmChange
                      }
                    >

                      <option value="acre">
                        {isHindi
                          ? "एकड़"
                          : "Acre"}
                      </option>

                      <option value="hectare">
                        {isHindi
                          ? "हेक्टेयर"
                          : "Hectare"}
                      </option>

                    </select>

                  </div>


                  <div className="profile-form-group">

                    <label htmlFor="farm-soil">
                      {isHindi
                        ? "मिट्टी"
                        : "Soil"}
                    </label>

                    <select
                      id="farm-soil"
                      name="soilType"
                      value={
                        farmForm.soilType
                      }
                      onChange={
                        handleFarmChange
                      }
                    >

                      <option value="black">
                        {isHindi
                          ? "काली मिट्टी"
                          : "Black Soil"}
                      </option>

                      <option value="red">
                        {isHindi
                          ? "लाल मिट्टी"
                          : "Red Soil"}
                      </option>

                      <option value="alluvial">
                        {isHindi
                          ? "जलोढ़ मिट्टी"
                          : "Alluvial Soil"}
                      </option>

                      <option value="sandy">
                        {isHindi
                          ? "रेतीली मिट्टी"
                          : "Sandy Soil"}
                      </option>

                      <option value="clay">
                        {isHindi
                          ? "चिकनी मिट्टी"
                          : "Clay Soil"}
                      </option>

                      <option value="loamy">
                        {isHindi
                          ? "दोमट मिट्टी"
                          : "Loamy Soil"}
                      </option>

                    </select>

                  </div>


                  <div className="profile-form-group">

                    <label htmlFor="farm-water">
                      {isHindi
                        ? "पानी का स्रोत"
                        : "Water Source"}
                    </label>

                    <select
                      id="farm-water"
                      name="waterSource"
                      value={
                        farmForm.waterSource
                      }
                      onChange={
                        handleFarmChange
                      }
                    >

                      <option value="borewell">
                        {isHindi
                          ? "बोरवेल"
                          : "Borewell"}
                      </option>

                      <option value="well">
                        {isHindi
                          ? "कुआँ"
                          : "Well"}
                      </option>

                      <option value="canal">
                        {isHindi
                          ? "नहर"
                          : "Canal"}
                      </option>

                      <option value="river">
                        {isHindi
                          ? "नदी"
                          : "River"}
                      </option>

                      <option value="rain">
                        {isHindi
                          ? "बारिश का पानी"
                          : "Rainwater"}
                      </option>

                      <option value="other">
                        {isHindi
                          ? "अन्य"
                          : "Other"}
                      </option>

                    </select>

                  </div>


                  <div className="profile-form-group">

                    <label htmlFor="farm-village">
                      {isHindi
                        ? "गाँव"
                        : "Village"}
                    </label>

                    <input
                      id="farm-village"
                      name="village"
                      value={
                        farmForm.village
                      }
                      onChange={
                        handleFarmChange
                      }
                    />

                  </div>


                  <div className="profile-form-group">

                    <label htmlFor="farm-district">
                      {isHindi
                        ? "जिला"
                        : "District"}
                    </label>

                    <input
                      id="farm-district"
                      name="district"
                      value={
                        farmForm.district
                      }
                      onChange={
                        handleFarmChange
                      }
                    />

                  </div>


                  <div className="profile-form-group">

                    <label htmlFor="farm-state">
                      {isHindi
                        ? "राज्य"
                        : "State"}
                    </label>

                    <input
                      id="farm-state"
                      name="state"
                      value={
                        farmForm.state
                      }
                      onChange={
                        handleFarmChange
                      }
                    />

                  </div>


                  <div className="profile-form-group">

                    <label htmlFor="farm-latitude">
                      {isHindi
                        ? "अक्षांश"
                        : "Latitude"}
                    </label>

                    <input
                      id="farm-latitude"
                      name="latitude"
                      type="number"
                      step="any"
                      min="-90"
                      max="90"
                      value={
                        farmForm.latitude
                      }
                      onChange={
                        handleFarmChange
                      }
                    />

                  </div>


                  <div className="profile-form-group">

                    <label htmlFor="farm-longitude">
                      {isHindi
                        ? "देशांतर"
                        : "Longitude"}
                    </label>

                    <input
                      id="farm-longitude"
                      name="longitude"
                      type="number"
                      step="any"
                      min="-180"
                      max="180"
                      value={
                        farmForm.longitude
                      }
                      onChange={
                        handleFarmChange
                      }
                    />

                  </div>

                </div>


                <div className="farm-form-actions">

                  <button
                    type="button"
                    className="secondary-button"
                    onClick={
                      resetFarmForm
                    }
                  >
                    {isHindi
                      ? "रद्द करें"
                      : "Cancel"}
                  </button>

                  <button
                    type="submit"
                    className="primary-button"
                    disabled={
                      savingFarm
                    }
                  >
                    {savingFarm
                      ? isHindi
                        ? "सेव हो रहा है..."
                        : "Saving..."
                      : editingFarmId
                        ? isHindi
                          ? "खेत अपडेट करें"
                          : "Update Farm"
                        : isHindi
                          ? "खेत सेव करें"
                          : "Save Farm"}
                  </button>

                </div>

              </form>

            )}


            {/* =================================================
                FARM LIST
            ================================================= */}

            <div className="profile-farm-list">

              {farms.length === 0 ? (

                <div className="empty-farm-state">

                  <div>
                    🌱
                  </div>

                  <h3>
                    {isHindi
                      ? "अभी कोई खेत नहीं है"
                      : "No farms yet"}
                  </h3>

                  <p>
                    {isHindi
                      ? "अपना पहला खेत जोड़ें।"
                      : "Add your first farm to get started."}
                  </p>

                </div>

              ) : (

                farms.map(
                  (farm) => {

                    const farmCropList =
                      farmCrops[
                        farm._id
                      ] || [];

                    const isCurrentCropForm =
                      cropFormFarmId ===
                      farm._id;

                    return (

                      <article
                        className="profile-farm-item"
                        key={farm._id}
                      >

                        {/* =================================================
                            FARM DETAILS
                        ================================================= */}

                        <div className="farm-item-main">

                          <div className="farm-item-icon">
                            🌾
                          </div>

                          <div>

                            <h3>
                              {farm.farmName}
                            </h3>

                            <p>
                              {farm.area?.value}{" "}
                              {farm.area?.unit ===
                              "hectare"
                                ? isHindi
                                  ? "हेक्टेयर"
                                  : "hectare"
                                : isHindi
                                  ? "एकड़"
                                  : "acre"}
                            </p>

                          </div>

                        </div>


                        {/* Farm Details */}

                        <div className="farm-item-details">

                          <span>
                            🪨{" "}

                            {isHindi
                              ? {
                                  black:
                                    "काली मिट्टी",
                                  red:
                                    "लाल मिट्टी",
                                  alluvial:
                                    "जलोढ़ मिट्टी",
                                  sandy:
                                    "रेतीली मिट्टी",
                                  clay:
                                    "चिकनी मिट्टी",
                                  loamy:
                                    "दोमट मिट्टी",
                                }[
                                  farm.soilType
                                ] ||
                                farm.soilType
                              : {
                                  black:
                                    "Black Soil",
                                  red:
                                    "Red Soil",
                                  alluvial:
                                    "Alluvial Soil",
                                  sandy:
                                    "Sandy Soil",
                                  clay:
                                    "Clay Soil",
                                  loamy:
                                    "Loamy Soil",
                                }[
                                  farm.soilType
                                ] ||
                                farm.soilType}

                          </span>


                          <span>
                            💧{" "}

                            {isHindi
                              ? {
                                  borewell:
                                    "बोरवेल",
                                  well:
                                    "कुआँ",
                                  canal:
                                    "नहर",
                                  river:
                                    "नदी",
                                  rain:
                                    "बारिश",
                                  other:
                                    "अन्य",
                                }[
                                  farm.waterSource
                                ] ||
                                farm.waterSource
                              : {
                                  borewell:
                                    "Borewell",
                                  well:
                                    "Well",
                                  canal:
                                    "Canal",
                                  river:
                                    "River",
                                  rain:
                                    "Rainwater",
                                  other:
                                    "Other",
                                }[
                                  farm.waterSource
                                ] ||
                                farm.waterSource}

                          </span>


                          {farm.location?.village && (
                            <span>
                              📍{" "}
                              {
                                farm.location.village
                              }
                            </span>
                          )}

                        </div>


                        {/* =================================================
                            CROP MANAGEMENT
                        ================================================= */}

                        <div className="profile-farm-crops-section">

                          <div className="profile-farm-crops-header">

                            <div>

                              <h3>
                                🌱{" "}
                                {isHindi
                                  ? "इस खेत की फसलें"
                                  : "Crops in this farm"}
                              </h3>

                              <p>
                                {
                                  farmCropList.length
                                }{" "}
                                {isHindi
                                  ? "फसल"
                                  : farmCropList.length ===
                                    1
                                    ? "crop"
                                    : "crops"}
                              </p>

                            </div>


                            <button
                              type="button"
                              className="add-crop-button"
                              disabled={
                                isOfflineData
                              }
                              onClick={() => {

                                if (
                                  isCurrentCropForm
                                ) {
                                  resetCropForm();
                                } else {
                                  openAddCrop(
                                    farm._id
                                  );
                                }

                              }}
                            >
                              {isCurrentCropForm
                                ? "✕"
                                : "+"}{" "}

                              {isCurrentCropForm
                                ? isHindi
                                  ? "बंद करें"
                                  : "Close"
                                : isHindi
                                  ? "फसल जोड़ें"
                                  : "Add Crop"}

                            </button>

                          </div>


                          {/* =================================================
                              CROP FORM
                          ================================================= */}

                          {isCurrentCropForm && (

                            <form
                              className="crop-form"
                              onSubmit={
                                handleCropSubmit
                              }
                            >

                              <div className="farm-form-title">

                                <h3>
                                  {editingCropId
                                    ? isHindi
                                      ? "फसल की जानकारी बदलें"
                                      : "Edit Crop"
                                    : isHindi
                                      ? "फसल जोड़ें"
                                      : "Add Crop"}
                                </h3>

                                <button
                                  type="button"
                                  className="close-form-button"
                                  onClick={
                                    resetCropForm
                                  }
                                >
                                  ×
                                </button>

                              </div>


                              <div className="crop-form-grid">

                                {/* Crop */}

                                <div className="profile-form-group">

                                  <label htmlFor={`crop-${farm._id}`}>
                                    {isHindi
                                      ? "फसल"
                                      : "Crop"}
                                  </label>

                                  <select
                                    id={`crop-${farm._id}`}
                                    name="cropId"
                                    value={
                                      cropForm.cropId
                                    }
                                    onChange={
                                      handleCropChange
                                    }
                                    required
                                  >

                                    <option value="">
                                      {isHindi
                                        ? "फसल चुनें"
                                        : "Select Crop"}
                                    </option>

                                    {crops.map(
                                      (crop) => (

                                        <option
                                          key={
                                            crop._id
                                          }
                                          value={
                                            crop._id
                                          }
                                        >
                                          {
                                            crop.name
                                          }
                                        </option>

                                      )
                                    )}

                                  </select>

                                </div>


                                {/* Season */}

                                <div className="profile-form-group">

                                  <label htmlFor={`season-${farm._id}`}>
                                    {isHindi
                                      ? "सीज़न"
                                      : "Season"}
                                  </label>

                                  <select
                                    id={`season-${farm._id}`}
                                    name="season"
                                    value={
                                      cropForm.season
                                    }
                                    onChange={
                                      handleCropChange
                                    }
                                  >

                                    <option value="kharif">
                                      {isHindi
                                        ? "खरीफ"
                                        : "Kharif"}
                                    </option>

                                    <option value="rabi">
                                      {isHindi
                                        ? "रबी"
                                        : "Rabi"}
                                    </option>

                                    <option value="zaid">
                                      {isHindi
                                        ? "जायद"
                                        : "Zaid"}
                                    </option>

                                  </select>

                                </div>


                                {/* Area */}

                                <div className="profile-form-group">

                                  <label htmlFor={`crop-area-${farm._id}`}>
                                    {isHindi
                                      ? "फसल क्षेत्रफल"
                                      : "Crop Area"}
                                  </label>

                                  <input
                                    id={`crop-area-${farm._id}`}
                                    name="areaValue"
                                    type="number"
                                    min="0.01"
                                    step="0.01"
                                    value={
                                      cropForm.areaValue
                                    }
                                    onChange={
                                      handleCropChange
                                    }
                                    placeholder={
                                      isHindi
                                        ? "वैकल्पिक"
                                        : "Optional"
                                    }
                                  />

                                </div>


                                {/* Area Unit */}

                                <div className="profile-form-group">

                                  <label htmlFor={`crop-unit-${farm._id}`}>
                                    {isHindi
                                      ? "क्षेत्र इकाई"
                                      : "Area Unit"}
                                  </label>

                                  <select
                                    id={`crop-unit-${farm._id}`}
                                    name="areaUnit"
                                    value={
                                      cropForm.areaUnit
                                    }
                                    onChange={
                                      handleCropChange
                                    }
                                  >

                                    <option value="acre">
                                      {isHindi
                                        ? "एकड़"
                                        : "Acre"}
                                    </option>

                                    <option value="hectare">
                                      {isHindi
                                        ? "हेक्टेयर"
                                        : "Hectare"}
                                    </option>

                                  </select>

                                </div>


                                {/* Sowing Date */}

                                <div className="profile-form-group">

                                  <label htmlFor={`crop-date-${farm._id}`}>
                                    {isHindi
                                      ? "बुवाई की तारीख"
                                      : "Sowing Date"}
                                  </label>

                                  <input
                                    id={`crop-date-${farm._id}`}
                                    name="sowingDate"
                                    type="date"
                                    value={
                                      cropForm.sowingDate
                                    }
                                    onChange={
                                      handleCropChange
                                    }
                                    required
                                  />

                                </div>


                                {/* Status */}

                                <div className="profile-form-group">

                                  <label htmlFor={`crop-status-${farm._id}`}>
                                    {isHindi
                                      ? "स्थिति"
                                      : "Status"}
                                  </label>

                                  <select
                                    id={`crop-status-${farm._id}`}
                                    name="status"
                                    value={
                                      cropForm.status
                                    }
                                    onChange={
                                      handleCropChange
                                    }
                                  >

                                    <option value="planned">
                                      {isHindi
                                        ? "योजना"
                                        : "Planned"}
                                    </option>

                                    <option value="growing">
                                      {isHindi
                                        ? "उग रही है"
                                        : "Growing"}
                                    </option>

                                    <option value="harvested">
                                      {isHindi
                                        ? "कटाई हो चुकी"
                                        : "Harvested"}
                                    </option>

                                    <option value="failed">
                                      {isHindi
                                        ? "फसल खराब"
                                        : "Failed"}
                                    </option>

                                  </select>

                                </div>


                                {/* Notes */}

                                <div className="profile-form-group full">

                                  <label htmlFor={`crop-notes-${farm._id}`}>
                                    {isHindi
                                      ? "नोट्स"
                                      : "Notes"}
                                  </label>

                                  <textarea
                                    id={`crop-notes-${farm._id}`}
                                    name="notes"
                                    rows="3"
                                    value={
                                      cropForm.notes
                                    }
                                    onChange={
                                      handleCropChange
                                    }
                                    placeholder={
                                      isHindi
                                        ? "फसल के बारे में अतिरिक्त जानकारी"
                                        : "Additional crop information"
                                    }
                                  />

                                </div>

                              </div>


                              <div className="farm-form-actions">

                                <button
                                  type="button"
                                  className="secondary-button"
                                  onClick={
                                    resetCropForm
                                  }
                                >
                                  {isHindi
                                    ? "रद्द करें"
                                    : "Cancel"}
                                </button>


                                <button
                                  type="submit"
                                  className="primary-button"
                                  disabled={
                                    cropSaving ||
                                    crops.length ===
                                      0
                                  }
                                >
                                  {cropSaving
                                    ? isHindi
                                      ? "सेव हो रहा है..."
                                      : "Saving..."
                                    : editingCropId
                                      ? isHindi
                                        ? "फसल अपडेट करें"
                                        : "Update Crop"
                                      : isHindi
                                        ? "फसल जोड़ें"
                                        : "Add Crop"}
                                </button>

                              </div>

                            </form>

                          )}


                          {/* =================================================
                              CROP LIST
                          ================================================= */}

                          {cropLoading ? (

                            <div className="crop-empty-state">
                              🌱{" "}
                              {isHindi
                                ? "फसलें लोड हो रही हैं..."
                                : "Loading crops..."}
                            </div>

                          ) : farmCropList.length ===
                            0 ? (

                            <div className="crop-empty-state">
                              🌱{" "}
                              {isHindi
                                ? "इस खेत में अभी कोई फसल नहीं है।"
                                : "No crop has been added to this farm yet."}
                            </div>

                          ) : (

                            <div className="profile-crop-list">

                              {farmCropList.map(
                                (farmCrop) => (

                                  <div
                                    className="profile-crop-item"
                                    key={
                                      farmCrop._id
                                    }
                                  >

                                    <div className="profile-crop-main">

                                      <span className="profile-crop-icon">
                                        🌱
                                      </span>

                                      <div>

                                        <strong>
                                          {
                                            farmCrop.crop?.name
                                          ||
                                            (
                                              isHindi
                                                ? "अज्ञात फसल"
                                                : "Unknown Crop"
                                            )
                                          }
                                        </strong>

                                        <small>
                                          {
                                            farmCrop.season ||
                                            "-"
                                          }

                                          {farmCrop.sowingDate &&
                                            ` · ${new Date(
                                              farmCrop.sowingDate
                                            ).toLocaleDateString(
                                              "en-IN"
                                            )}`}

                                        </small>

                                      </div>

                                    </div>


                                    <div className="profile-crop-meta">

                                      {farmCrop.area?.value && (

                                        <span>
                                          📐{" "}
                                          {
                                            farmCrop.area
                                              .value
                                          }{" "}
                                          {
                                            farmCrop.area
                                              .unit ===
                                            "hectare"
                                              ? isHindi
                                                ? "हेक्टेयर"
                                                : "ha"
                                              : isHindi
                                                ? "एकड़"
                                                : "acre"
                                          }
                                        </span>

                                      )}


                                      <span>
                                        🌿{" "}
                                        {
                                          farmCrop.status ||
                                          "growing"
                                        }
                                      </span>

                                    </div>


                                    <div className="profile-crop-actions">

                                      <button
                                        type="button"
                                        className="edit-farm-button"
                                        disabled={
                                          isOfflineData
                                        }
                                        title={
                                          isHindi
                                            ? "फसल बदलें"
                                            : "Edit Crop"
                                        }
                                        onClick={() =>
                                          startEditCrop(
                                            farm._id,
                                            farmCrop
                                          )
                                        }
                                      >
                                        ✏️
                                      </button>


                                      <button
                                        type="button"
                                        className="delete-farm-button"
                                        disabled={
                                          isOfflineData ||
                                          deletingCropId ===
                                            farmCrop._id
                                        }
                                        title={
                                          isHindi
                                            ? "फसल हटाएँ"
                                            : "Delete Crop"
                                        }
                                        onClick={() =>
                                          handleDeleteCrop(
                                            farmCrop._id
                                          )
                                        }
                                      >
                                        {
                                          deletingCropId ===
                                          farmCrop._id
                                            ? "..."
                                            : "🗑️"
                                        }
                                      </button>

                                    </div>

                                  </div>

                                )
                              )}

                            </div>

                          )}

                        </div>


                        {/* =================================================
                            FARM ACTIONS
                        ================================================= */}

                        <div className="farm-item-actions">

                          <button
                            type="button"
                            className="edit-farm-button"
                            disabled={
                              isOfflineData
                            }
                            onClick={() =>
                              startEditFarm(
                                farm
                              )
                            }
                          >
                            ✏️{" "}
                            {isHindi
                              ? "बदलें"
                              : "Edit"}
                          </button>


                          <button
                            type="button"
                            className="delete-farm-button"
                            disabled={
                              isOfflineData ||
                              deletingFarmId ===
                                farm._id
                            }
                            onClick={() =>
                              handleDeleteFarm(
                                farm._id
                              )
                            }
                          >
                            {deletingFarmId ===
                            farm._id
                              ? "..."
                              : "🗑️"}
                          </button>

                        </div>

                      </article>

                    );
                  }
                )

              )}

            </div>

          </section>

        </div>

      </div>

    </main>
    </AppLayout>
  );
};

export default Profile;
