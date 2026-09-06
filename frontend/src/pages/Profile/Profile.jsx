import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useLanguage } from "../../context/LanguageContext";
import { getAuthSession } from "../../services/storage/authStorage";
import {
  getFarmer,
  updateFarmer,
  getFarmerFarms,
  createFarm,
  updateFarm,
  deleteFarm,
} from "../../services/api/api";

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

const Profile = () => {
  const navigate = useNavigate();

  const { language } = useLanguage();

  const authSession = getAuthSession();

  const farmerId = authSession?.user?.id;

  const isHindi = language === "hi";

  const [farmer, setFarmer] = useState(null);
  const [farms, setFarms] = useState([]);

  const [loading, setLoading] = useState(true);

  const [savingProfile, setSavingProfile] = useState(false);

  const [savingFarm, setSavingFarm] = useState(false);

  const [deletingFarmId, setDeletingFarmId] = useState(null);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  const [profileForm, setProfileForm] = useState({
    name: "",
    phone: "",
    language: "hi",
  });

  const [farmForm, setFarmForm] = useState(EMPTY_FARM);

  const [editingFarmId, setEditingFarmId] = useState(null);

  const [showFarmForm, setShowFarmForm] = useState(false);

  /*
   * -------------------------------------------------------
   * Load farmer + farms
   * -------------------------------------------------------
   */

  const loadProfile = async () => {
    if (!farmerId) {
      setError(isHindi ? "कृपया पहले लॉगिन करें।" : "Please login first.");

      setLoading(false);

      return;
    }

    try {
      setLoading(true);

      setError("");

      const [farmerResult, farmsResult] = await Promise.all([
        getFarmer(farmerId),
        getFarmerFarms(farmerId),
      ]);

      const farmerData = farmerResult?.data;

      const farmData = farmsResult?.data || [];

      setFarmer(farmerData);

      setFarms(farmData);

      setProfileForm({
        name: farmerData?.name || "",
        phone: farmerData?.phone || "",
        language: farmerData?.language || "hi",
      });
    } catch (loadError) {
      console.error("Profile loading error:", loadError);

      setError(
        loadError.message ||
          (isHindi ? "प्रोफाइल लोड नहीं हो सकी।" : "Unable to load profile."),
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, [farmerId]);

  /*
   * -------------------------------------------------------
   * Profile form
   * -------------------------------------------------------
   */

  const handleProfileChange = (event) => {
    const { name, value } = event.target;

    setProfileForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleProfileSubmit = async (event) => {
    event.preventDefault();

    setError("");

    setSuccess("");

    if (!profileForm.name.trim()) {
      setError(isHindi ? "नाम दर्ज करें।" : "Enter your name.");

      return;
    }

    try {
      setSavingProfile(true);

      const result = await updateFarmer(farmerId, {
        name: profileForm.name.trim(),
        phone: profileForm.phone.trim(),
        language: profileForm.language,
      });

      const updatedFarmer = result.data;

      setFarmer(updatedFarmer);

      setProfileForm({
        name: updatedFarmer.name || "",
        phone: updatedFarmer.phone || "",
        language: updatedFarmer.language || "hi",
      });

      setSuccess(
        isHindi
          ? "प्रोफाइल सफलतापूर्वक अपडेट हो गई।"
          : "Profile updated successfully.",
      );
    } catch (saveError) {
      console.error("Profile update error:", saveError);

      setError(
        saveError.message ||
          (isHindi
            ? "प्रोफाइल अपडेट नहीं हो सकी।"
            : "Unable to update profile."),
      );
    } finally {
      setSavingProfile(false);
    }
  };

  /*
   * -------------------------------------------------------
   * Farm form helpers
   * -------------------------------------------------------
   */

  const resetFarmForm = () => {
    setFarmForm(EMPTY_FARM);

    setEditingFarmId(null);

    setShowFarmForm(false);
  };

  const handleFarmChange = (event) => {
    const { name, value } = event.target;

    setFarmForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const startEditFarm = (farm) => {
    setError("");

    setSuccess("");

    setEditingFarmId(farm._id);

    setFarmForm({
      farmName: farm.farmName || "",
      area: farm.area?.value ?? "",
      unit: farm.area?.unit || "acre",
      soilType: farm.soilType || "black",
      waterSource: farm.waterSource || "borewell",
      village: farm.location?.village || "",
      district: farm.location?.district || "",
      state: farm.location?.state || "",
      latitude: farm.location?.latitude ?? "",
      longitude: farm.location?.longitude ?? "",
    });

    setShowFarmForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleFarmSubmit = async (event) => {
    event.preventDefault();

    setError("");

    setSuccess("");

    const numericArea = Number(farmForm.area);

    if (!farmForm.farmName.trim()) {
      setError(isHindi ? "खेत का नाम दर्ज करें।" : "Enter the farm name.");

      return;
    }

    if (!Number.isFinite(numericArea) || numericArea <= 0) {
      setError(
        isHindi
          ? "खेत का क्षेत्रफल सही दर्ज करें।"
          : "Enter a valid farm area.",
      );

      return;
    }

    const location = {};

    if (farmForm.village.trim()) {
      location.village = farmForm.village.trim();
    }

    if (farmForm.district.trim()) {
      location.district = farmForm.district.trim();
    }

    if (farmForm.state.trim()) {
      location.state = farmForm.state.trim();
    }

    if (farmForm.latitude !== "") {
      location.latitude = Number(farmForm.latitude);
    }

    if (farmForm.longitude !== "") {
      location.longitude = Number(farmForm.longitude);
    }

    const payload = {
      farmName: farmForm.farmName.trim(),
      area: numericArea,
      unit: farmForm.unit,
      soilType: farmForm.soilType,
      waterSource: farmForm.waterSource,
      location,
    };

    try {
      setSavingFarm(true);

      let result;

      if (editingFarmId) {
        result = await updateFarm(editingFarmId, payload);
      } else {
        result = await createFarm(farmerId, payload);
      }

      const updatedFarm = result.data;

      if (editingFarmId) {
        setFarms((previous) =>
          previous.map((farm) =>
            farm._id === editingFarmId ? updatedFarm : farm,
          ),
        );

        setSuccess(
          isHindi
            ? "खेत की जानकारी अपडेट हो गई।"
            : "Farm updated successfully.",
        );
      } else {
        setFarms((previous) => [updatedFarm, ...previous]);

        setSuccess(
          isHindi
            ? "नया खेत सफलतापूर्वक जोड़ा गया।"
            : "Farm added successfully.",
        );
      }

      resetFarmForm();
    } catch (farmError) {
      console.error("Farm save error:", farmError);

      setError(
        farmError.message ||
          (isHindi
            ? "खेत की जानकारी सेव नहीं हो सकी।"
            : "Unable to save farm."),
      );
    } finally {
      setSavingFarm(false);
    }
  };

  /*
   * -------------------------------------------------------
   * Delete farm
   * -------------------------------------------------------
   */

  const handleDeleteFarm = async (farmId) => {
    const confirmed = window.confirm(
      isHindi
        ? "क्या आप इस खेत को हटाना चाहते हैं?"
        : "Do you want to delete this farm?",
    );

    if (!confirmed) {
      return;
    }

    setError("");

    setSuccess("");

    try {
      setDeletingFarmId(farmId);

      await deleteFarm(farmId);

      setFarms((previous) => previous.filter((farm) => farm._id !== farmId));

      if (editingFarmId === farmId) {
        resetFarmForm();
      }

      setSuccess(
        isHindi
          ? "खेत सफलतापूर्वक हटा दिया गया।"
          : "Farm deleted successfully.",
      );
    } catch (deleteError) {
      console.error("Farm delete error:", deleteError);

      setError(
        deleteError.message ||
          (isHindi ? "खेत हटाया नहीं जा सका।" : "Unable to delete farm."),
      );
    } finally {
      setDeletingFarmId(null);
    }
  };

  /*
   * -------------------------------------------------------
   * Invalid session
   * -------------------------------------------------------
   */

  if (!farmerId) {
    return (
      <main className="profile-page">
        <section className="profile-message-card">
          <div className="profile-message-icon">🔐</div>

          <h2>{isHindi ? "लॉगिन आवश्यक है" : "Login required"}</h2>

          <button type="button" onClick={() => navigate("/login")}>
            {isHindi ? "लॉगिन करें" : "Login"}
          </button>
        </section>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="profile-page">
        <section className="profile-message-card">
          <div className="profile-message-icon">🌾</div>

          <h2>
            {isHindi ? "प्रोफाइल लोड हो रही है..." : "Loading profile..."}
          </h2>
        </section>
      </main>
    );
  }

  return (
    <main className="profile-page">
      <div className="profile-container">
        {/* Header */}

        <header className="profile-header">
          <div>
            <button
              type="button"
              className="back-button"
              onClick={() => navigate("/dashboard")}
            >
              ← {isHindi ? "डैशबोर्ड" : "Dashboard"}
            </button>

            <div className="profile-heading">
              <div className="profile-avatar">👨‍🌾</div>

              <div>
                <p>{isHindi ? "किसान प्रोफाइल" : "Farmer Profile"}</p>

                <h1>{farmer?.name}</h1>
              </div>
            </div>
          </div>
        </header>

        {/* Messages */}

        {error && (
          <div className="profile-alert profile-alert-error" role="alert">
            ⚠️ {error}
          </div>
        )}

        {success && (
          <div className="profile-alert profile-alert-success" role="status">
            ✓ {success}
          </div>
        )}

        <div className="profile-grid">
          {/* Farmer Profile */}

          <section className="profile-card">
            <div className="profile-card-header">
              <div>
                <span className="profile-card-icon">👤</span>

                <div>
                  <h2>
                    {isHindi ? "व्यक्तिगत जानकारी" : "Personal Information"}
                  </h2>

                  <p>
                    {isHindi
                      ? "अपनी प्रोफाइल जानकारी अपडेट करें"
                      : "Update your personal information"}
                  </p>
                </div>
              </div>
            </div>

            <form className="profile-form" onSubmit={handleProfileSubmit}>
              <div className="profile-form-group">
                <label htmlFor="profile-name">
                  {isHindi ? "पूरा नाम" : "Full Name"}
                </label>

                <input
                  id="profile-name"
                  name="name"
                  value={profileForm.name}
                  onChange={handleProfileChange}
                  autoComplete="name"
                />
              </div>

              <div className="profile-form-group">
                <label htmlFor="profile-phone">
                  {isHindi ? "मोबाइल नंबर" : "Mobile Number"}
                </label>

                <input
                  id="profile-phone"
                  name="phone"
                  type="tel"
                  value={profileForm.phone}
                  onChange={handleProfileChange}
                  autoComplete="tel"
                  inputMode="numeric"
                />
              </div>

              <div className="profile-form-group">
                <label htmlFor="profile-language">
                  {isHindi ? "भाषा" : "Language"}
                </label>

                <select
                  id="profile-language"
                  name="language"
                  value={profileForm.language}
                  onChange={handleProfileChange}
                >
                  <option value="hi">हिंदी</option>

                  <option value="en">English</option>
                </select>
              </div>

              <button
                className="primary-button"
                type="submit"
                disabled={savingProfile}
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

          {/* Farm Management */}

          <section className="profile-card farm-management-card">
            <div className="profile-card-header">
              <div>
                <span className="profile-card-icon">🌾</span>

                <div>
                  <h2>{isHindi ? "मेरे खेत" : "My Farms"}</h2>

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
                onClick={() => {
                  setError("");
                  setSuccess("");
                  setEditingFarmId(null);
                  setFarmForm(EMPTY_FARM);
                  setShowFarmForm((previous) => !previous);
                }}
              >
                +<span>{isHindi ? "नया खेत" : "Add Farm"}</span>
              </button>
            </div>

            {showFarmForm && (
              <form className="farm-form" onSubmit={handleFarmSubmit}>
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
                    onClick={resetFarmForm}
                  >
                    ×
                  </button>
                </div>

                <div className="farm-form-grid">
                  <div className="profile-form-group full">
                    <label htmlFor="farm-name">
                      {isHindi ? "खेत का नाम" : "Farm Name"}
                    </label>

                    <input
                      id="farm-name"
                      name="farmName"
                      value={farmForm.farmName}
                      onChange={handleFarmChange}
                      placeholder={
                        isHindi ? "जैसे - मेरा मुख्य खेत" : "e.g. My Main Farm"
                      }
                    />
                  </div>

                  <div className="profile-form-group">
                    <label htmlFor="farm-area">
                      {isHindi ? "क्षेत्रफल" : "Area"}
                    </label>

                    <input
                      id="farm-area"
                      name="area"
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={farmForm.area}
                      onChange={handleFarmChange}
                    />
                  </div>

                  <div className="profile-form-group">
                    <label htmlFor="farm-unit">
                      {isHindi ? "इकाई" : "Unit"}
                    </label>

                    <select
                      id="farm-unit"
                      name="unit"
                      value={farmForm.unit}
                      onChange={handleFarmChange}
                    >
                      <option value="acre">{isHindi ? "एकड़" : "Acre"}</option>

                      <option value="hectare">
                        {isHindi ? "हेक्टेयर" : "Hectare"}
                      </option>
                    </select>
                  </div>

                  <div className="profile-form-group">
                    <label htmlFor="farm-soil">
                      {isHindi ? "मिट्टी" : "Soil"}
                    </label>

                    <select
                      id="farm-soil"
                      name="soilType"
                      value={farmForm.soilType}
                      onChange={handleFarmChange}
                    >
                      <option value="black">
                        {isHindi ? "काली मिट्टी" : "Black Soil"}
                      </option>

                      <option value="red">
                        {isHindi ? "लाल मिट्टी" : "Red Soil"}
                      </option>

                      <option value="alluvial">
                        {isHindi ? "जलोढ़ मिट्टी" : "Alluvial Soil"}
                      </option>

                      <option value="sandy">
                        {isHindi ? "रेतीली मिट्टी" : "Sandy Soil"}
                      </option>

                      <option value="clay">
                        {isHindi ? "चिकनी मिट्टी" : "Clay Soil"}
                      </option>

                      <option value="loamy">
                        {isHindi ? "दोमट मिट्टी" : "Loamy Soil"}
                      </option>
                    </select>
                  </div>

                  <div className="profile-form-group">
                    <label htmlFor="farm-water">
                      {isHindi ? "पानी का स्रोत" : "Water Source"}
                    </label>

                    <select
                      id="farm-water"
                      name="waterSource"
                      value={farmForm.waterSource}
                      onChange={handleFarmChange}
                    >
                      <option value="borewell">
                        {isHindi ? "बोरवेल" : "Borewell"}
                      </option>

                      <option value="well">{isHindi ? "कुआँ" : "Well"}</option>

                      <option value="canal">{isHindi ? "नहर" : "Canal"}</option>

                      <option value="river">{isHindi ? "नदी" : "River"}</option>

                      <option value="rain">
                        {isHindi ? "बारिश का पानी" : "Rainwater"}
                      </option>

                      <option value="other">
                        {isHindi ? "अन्य" : "Other"}
                      </option>
                    </select>
                  </div>

                  <div className="profile-form-group">
                    <label htmlFor="farm-village">
                      {isHindi ? "गाँव" : "Village"}
                    </label>

                    <input
                      id="farm-village"
                      name="village"
                      value={farmForm.village}
                      onChange={handleFarmChange}
                    />
                  </div>

                  <div className="profile-form-group">
                    <label htmlFor="farm-district">
                      {isHindi ? "जिला" : "District"}
                    </label>

                    <input
                      id="farm-district"
                      name="district"
                      value={farmForm.district}
                      onChange={handleFarmChange}
                    />
                  </div>

                  <div className="profile-form-group">
                    <label htmlFor="farm-state">
                      {isHindi ? "राज्य" : "State"}
                    </label>

                    <input
                      id="farm-state"
                      name="state"
                      value={farmForm.state}
                      onChange={handleFarmChange}
                    />
                  </div>

                  <div className="profile-form-group">
                    <label htmlFor="farm-latitude">
                      {isHindi ? "अक्षांश" : "Latitude"}
                    </label>

                    <input
                      id="farm-latitude"
                      name="latitude"
                      type="number"
                      step="any"
                      min="-90"
                      max="90"
                      value={farmForm.latitude}
                      onChange={handleFarmChange}
                    />
                  </div>

                  <div className="profile-form-group">
                    <label htmlFor="farm-longitude">
                      {isHindi ? "देशांतर" : "Longitude"}
                    </label>

                    <input
                      id="farm-longitude"
                      name="longitude"
                      type="number"
                      step="any"
                      min="-180"
                      max="180"
                      value={farmForm.longitude}
                      onChange={handleFarmChange}
                    />
                  </div>
                </div>

                <div className="farm-form-actions">
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={resetFarmForm}
                  >
                    {isHindi ? "रद्द करें" : "Cancel"}
                  </button>

                  <button
                    type="submit"
                    className="primary-button"
                    disabled={savingFarm}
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

            <div className="profile-farm-list">
              {farms.length === 0 ? (
                <div className="empty-farm-state">
                  <div>🌱</div>

                  <h3>{isHindi ? "अभी कोई खेत नहीं है" : "No farms yet"}</h3>

                  <p>
                    {isHindi
                      ? "अपना पहला खेत जोड़ें।"
                      : "Add your first farm to get started."}
                  </p>
                </div>
              ) : (
                farms.map((farm) => (
                  <article className="profile-farm-item" key={farm._id}>
                    <div className="farm-item-main">
                      <div className="farm-item-icon">🌾</div>

                      <div>
                        <h3>{farm.farmName}</h3>

                        <p>
                          {farm.area?.value}{" "}
                          {farm.area?.unit === "hectare"
                            ? isHindi
                              ? "हेक्टेयर"
                              : "hectare"
                            : isHindi
                              ? "एकड़"
                              : "acre"}
                        </p>
                      </div>
                    </div>

                    <div className="farm-item-details">
                      <span>
                        🪨{" "}
                        {farm.soilType
                          ? isHindi
                            ? {
                                black: "काली मिट्टी",
                                red: "लाल मिट्टी",
                                alluvial: "जलोढ़ मिट्टी",
                                sandy: "रेतीली मिट्टी",
                                clay: "चिकनी मिट्टी",
                                loamy: "दोमट मिट्टी",
                              }[farm.soilType] || farm.soilType
                            : {
                                black: "Black Soil",
                                red: "Red Soil",
                                alluvial: "Alluvial Soil",
                                sandy: "Sandy Soil",
                                clay: "Clay Soil",
                                loamy: "Loamy Soil",
                              }[farm.soilType] || farm.soilType
                          : isHindi
                            ? "मिट्टी नहीं"
                            : "Soil not set"}
                      </span>

                      <span>
                        💧{" "}
                        {farm.waterSource
                          ? isHindi
                            ? {
                                borewell: "बोरवेल",
                                well: "कुआँ",
                                canal: "नहर",
                                river: "नदी",
                                rain: "बारिश",
                                other: "अन्य",
                              }[farm.waterSource] || farm.waterSource
                            : {
                                borewell: "Borewell",
                                well: "Well",
                                canal: "Canal",
                                river: "River",
                                rain: "Rainwater",
                                other: "Other",
                              }[farm.waterSource] || farm.waterSource
                          : isHindi
                            ? "पानी नहीं"
                            : "Water not set"}
                      </span>

                      {farm.location?.village && (
                        <span>📍 {farm.location.village}</span>
                      )}
                    </div>

                    <div className="farm-item-actions">
                      <button
                        type="button"
                        className="edit-farm-button"
                        onClick={() => startEditFarm(farm)}
                      >
                        ✏️ {isHindi ? "बदलें" : "Edit"}
                      </button>

                      <button
                        type="button"
                        className="delete-farm-button"
                        disabled={deletingFarmId === farm._id}
                        onClick={() => handleDeleteFarm(farm._id)}
                      >
                        {deletingFarmId === farm._id ? "..." : "🗑️"}
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default Profile;
