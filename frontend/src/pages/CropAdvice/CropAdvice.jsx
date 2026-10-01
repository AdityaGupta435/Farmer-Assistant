import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useLanguage } from "../../context/LanguageContext";
import useNetworkStatus from "../../hooks/useNetworkStatus";
import { getCrops } from "../../services/api/api";

import "./CropAdvice.css";

const CropAdvice = () => {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const isOnline = useNetworkStatus();

  const initialLoadRef = useRef(false);
  const requestIdRef = useRef(0);
  const previousOnlineRef = useRef(isOnline);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const [crops, setCrops] = useState([]);
  const [selectedCrop, setSelectedCrop] = useState(null);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* =========================
     LOAD CROPS
  ========================= */

  const loadCrops = async ({
    searchValue = "",
    categoryValue = "",
    pageValue = 1,
  } = {}) => {
    const requestId = ++requestIdRef.current;
    if (!isOnline) {
      setError(
        language === "hi"
          ? "फसल की सलाह के लिए इंटरनेट कनेक्शन आवश्यक है।"
          : "Internet connection is required for Crop Advice."
      );
      setCrops([]);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const result = await getCrops({
        search: searchValue,
        category: categoryValue,
        page: pageValue,
        limit: 20,
      });
      if (requestId !== requestIdRef.current) {
  return;
}

      if (!result?.success) {
        throw new Error(
          result?.message ||
            "Unable to load crop information."
        );
      }

      setCrops(
        Array.isArray(result.data)
          ? result.data
          : []
      );

      setPage(
        result?.pagination?.page ||
          pageValue
      );

      setTotalPages(
        result?.pagination?.totalPages ||
          1
      );
    } catch (err) {
      if (requestId !== requestIdRef.current) {
        return;
      }

      console.error(
        "Crop Advice loading error:",
        err
      );

      const errorMessage =
        err?.message ||
        (language === "hi"
          ? "सर्वर से फसल की जानकारी प्राप्त नहीं हो सकी। कृपया दोबारा कोशिश करें।"
          : "Unable to retrieve crop information from the server. Please try again.");

      setError(errorMessage);
      setCrops([]);
      setTotalPages(1);
    } finally {
      if (requestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  };

  /* =========================
     INITIAL LOAD
  ========================= */

  useEffect(() => {
    if (!isOnline) {
      setCrops([]);

      setError(
        language === "hi"
          ? "फसल की सलाह के लिए इंटरनेट कनेक्शन आवश्यक है।"
          : "Internet connection is required for Crop Advice."
      );

      return;
    }

    if (initialLoadRef.current) {
      return;
    }

    initialLoadRef.current = true;

    loadCrops({
      searchValue: "",
      categoryValue: "",
      pageValue: 1,
    });
  }, [isOnline]);

  /* =========================
     NETWORK RECONNECT
  ========================= */

  useEffect(() => {
    const wasOffline = !previousOnlineRef.current;
    const isNowOnline = isOnline;

    previousOnlineRef.current = isOnline;

    if (!wasOffline || !isNowOnline) {
      return;
    }

    setError("");

    loadCrops({
      searchValue: search.trim(),
      categoryValue: category,
      pageValue: page,
    });
  }, [isOnline]);

  const handleRetry = () => {
  setSelectedCrop(null);

  loadCrops({
    searchValue: search.trim(),
    categoryValue: category,
    pageValue: page,
  });
};


  /* =========================
     SEARCH
  ========================= */

  const handleSearch = (event) => {
    event.preventDefault();

    setSelectedCrop(null);
    setPage(1);

    loadCrops({
      searchValue: search.trim(),
      categoryValue: category,
      pageValue: 1,
    });
  };

  /* =========================
     CLEAR SEARCH
  ========================= */

  const handleClearSearch = () => {
    setSearch("");
    setCategory("");
    setSelectedCrop(null);
    setPage(1);

    loadCrops({
      searchValue: "",
      categoryValue: "",
      pageValue: 1,
    });
  };

  /* =========================
     CATEGORY FILTER
  ========================= */

  const handleCategoryChange = (event) => {
    const selectedCategory =
      event.target.value;

    setCategory(selectedCategory);
    setSelectedCrop(null);
    setPage(1);

    loadCrops({
      searchValue: search.trim(),
      categoryValue: selectedCategory,
      pageValue: 1,
    });
  };

  /* =========================
     PAGINATION
  ========================= */

  const handlePreviousPage = () => {
    if (page <= 1 || loading) {
      return;
    }

    const nextPage = page - 1;

    setSelectedCrop(null);
    setPage(nextPage);

    loadCrops({
      searchValue: search.trim(),
      categoryValue: category,
      pageValue: nextPage,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleNextPage = () => {
    if (
      page >= totalPages ||
      loading
    ) {
      return;
    }

    const nextPage = page + 1;

    setSelectedCrop(null);
    setPage(nextPage);

    loadCrops({
      searchValue: search.trim(),
      categoryValue: category,
      pageValue: nextPage,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* =========================
     FORMAT WATER
  ========================= */

  const getWaterRequirement = (value) => {
    const labels = {
      very_low:
        language === "hi"
          ? "बहुत कम"
          : "Very Low",

      low:
        language === "hi"
          ? "कम"
          : "Low",

      medium:
        language === "hi"
          ? "मध्यम"
          : "Medium",

      high:
        language === "hi"
          ? "अधिक"
          : "High",

      very_high:
        language === "hi"
          ? "बहुत अधिक"
          : "Very High",
    };

    return (
      labels[value] ||
      value ||
      (language === "hi"
        ? "उपलब्ध नहीं"
        : "Not available")
    );
  };

  /* =========================
     FORMAT CATEGORY
  ========================= */

  const getCategory = (value) => {
    const categories = {
      cereal:
        language === "hi"
          ? "अनाज"
          : "Cereal",

      pulse:
        language === "hi"
          ? "दलहन"
          : "Pulse",

      oilseed:
        language === "hi"
          ? "तिलहन"
          : "Oilseed",

      cash_crop:
        language === "hi"
          ? "नकदी फसल"
          : "Cash Crop",

      vegetable:
        language === "hi"
          ? "सब्जी"
          : "Vegetable",

      fruit:
        language === "hi"
          ? "फल"
          : "Fruit",

      spice:
        language === "hi"
          ? "मसाला"
          : "Spice",

      other:
        language === "hi"
          ? "अन्य"
          : "Other",
    };

    return (
      categories[value] ||
      value ||
      (language === "hi"
        ? "अन्य"
        : "Other")
    );
  };

  /* =========================
     MONTHS
  ========================= */

  const getMonthName = (month) => {
    const hindiMonths = [
      "जनवरी",
      "फरवरी",
      "मार्च",
      "अप्रैल",
      "मई",
      "जून",
      "जुलाई",
      "अगस्त",
      "सितंबर",
      "अक्टूबर",
      "नवंबर",
      "दिसंबर",
    ];

    const englishMonths = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    return language === "hi"
      ? hindiMonths[month - 1]
      : englishMonths[month - 1];
  };

  /* =========================
     ARRAY TEXT
  ========================= */

  const renderArray = (items) => {
    if (!Array.isArray(items) || items.length === 0) {
      return (
        <span className="crop-detail-muted">
          {language === "hi"
            ? "जानकारी उपलब्ध नहीं है"
            : "Information not available"}
        </span>
      );
    }

    return (
      <div className="crop-tag-list">
        {items.map((item, index) => (
          <span
            className="crop-tag"
            key={`${item}-${index}`}
          >
            {item}
          </span>
        ))}
      </div>
    );
  };

  /* =========================
     NUMBER VALUE
  ========================= */

  const numberValue = (
    value,
    suffix = ""
  ) => {
    if (
      value === null ||
      value === undefined ||
      value === ""
    ) {
      return (
        <span className="crop-detail-muted">
          {language === "hi"
            ? "उपलब्ध नहीं"
            : "Not available"}
        </span>
      );
    }

    return `${value}${suffix}`;
  };

  /* =========================
     IMAGE
  ========================= */

  const getCropImage = (crop) => {
    return crop?.image?.url || "";
  };

  const handleCropImageError = (event) => {
    event.currentTarget.style.display = "none";

    const placeholder =
      event.currentTarget.parentElement?.querySelector(
        ".crop-image-error-placeholder"
      );

    if (placeholder) {
      placeholder.style.display = "grid";
    }
  };

  /* =========================
     OFFLINE SCREEN
  ========================= */

  if (!isOnline) {
    return (
      <main className="crop-advice-page">

        <div className="crop-advice-container">

          <button
            type="button"
            className="crop-back-button"
            onClick={() =>
              navigate("/dashboard")
            }
          >
            ←{" "}
            {language === "hi"
              ? "डैशबोर्ड"
              : "Dashboard"}
          </button>

          <section className="crop-offline-card">

            <div className="crop-offline-icon">
              ⚠️
            </div>

            <h1>
              {language === "hi"
                ? "इंटरनेट कनेक्शन आवश्यक है"
                : "Internet Connection Required"}
            </h1>

            <p>
              {language === "hi"
                ? "फसल की सलाह ऑनलाइन उपलब्ध है। फसल की जानकारी खोजने के लिए कृपया इंटरनेट से कनेक्ट करें।"
                : "Crop Advice is available online. Please connect to the internet to search crop information."}
            </p>

            <button
              type="button"
              className="crop-primary-button"
              onClick={() =>
                navigate("/dashboard")
              }
            >
              {language === "hi"
                ? "डैशबोर्ड पर जाएँ"
                : "Go to Dashboard"}
            </button>

          </section>

        </div>

      </main>
    );
  }

  return (
    <main className="crop-advice-page">

      <div className="crop-advice-container">

        {/* =========================
            HEADER
        ========================= */}

        <header className="crop-advice-header">

          <button
            type="button"
            className="crop-back-button"
            onClick={() =>
              navigate("/dashboard")
            }
          >
            ←{" "}
            {language === "hi"
              ? "डैशबोर्ड"
              : "Dashboard"}
          </button>

          <div className="crop-title-area">

            <div className="crop-title-icon">
              🌱
            </div>

            <div>
              <h1>
                {language === "hi"
                  ? "फसल की सलाह"
                  : "Crop Advice"}
              </h1>

              <p>
                {language === "hi"
                  ? "किसी भी फसल की खेती संबंधी जानकारी खोजें"
                  : "Search farming information for any crop"}
              </p>
            </div>

          </div>

        </header>

        {/* =========================
            SEARCH
        ========================= */}

        <section className="crop-search-section">

          <form
            className="crop-search-form"
            onSubmit={handleSearch}
          >

            <div className="crop-search-input-wrapper">

              <span
                className="crop-search-icon"
                aria-hidden="true"
              >
                🔍
              </span>

              <input
                type="search"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder={
                  language === "hi"
                    ? "फसल का नाम खोजें..."
                    : "Search crop name..."
                }
                aria-label={
                  language === "hi"
                    ? "फसल खोजें"
                    : "Search crop"
                }
              />

              {search && (
                <button
                  type="button"
                  className="crop-clear-button"
                  onClick={handleClearSearch}
                  aria-label={
                    language === "hi"
                      ? "खोज साफ करें"
                      : "Clear search"
                  }
                >
                  ×
                </button>
              )}

            </div>

            <select
              className="crop-category-select"
              value={category}
              onChange={handleCategoryChange}
              aria-label={
                language === "hi"
                  ? "फसल श्रेणी चुनें"
                  : "Select crop category"
              }
            >
              <option value="">
                {language === "hi"
                  ? "सभी श्रेणियां"
                  : "All Categories"}
              </option>

              <option value="cereal">
                {language === "hi"
                  ? "अनाज"
                  : "Cereal"}
              </option>

              <option value="pulse">
                {language === "hi"
                  ? "दलहन"
                  : "Pulse"}
              </option>

              <option value="oilseed">
                {language === "hi"
                  ? "तिलहन"
                  : "Oilseed"}
              </option>

              <option value="vegetable">
                {language === "hi"
                  ? "सब्जियां"
                  : "Vegetable"}
              </option>

              <option value="fruit">
                {language === "hi"
                  ? "फल"
                  : "Fruit"}
              </option>

              <option value="spice">
                {language === "hi"
                  ? "मसाले"
                  : "Spice"}
              </option>

              <option value="cash_crop">
                {language === "hi"
                  ? "नकदी फसल"
                  : "Cash Crop"}
              </option>

              <option value="other">
                {language === "hi"
                  ? "अन्य"
                  : "Other"}
              </option>
            </select>

            <button
              type="submit"
              className="crop-primary-button crop-search-button"
              disabled={loading}
            >
              {loading
                ? language === "hi"
                  ? "खोज रहे हैं..."
                  : "Searching..."
                : language === "hi"
                ? "खोजें"
                : "Search"}
            </button>

          </form>

        </section>

        {/* =========================
            ERROR
        ========================= */}

       {error && (
  <div className="crop-error-card">
    <div className="crop-error-content">
      <span
        className="crop-error-icon"
        aria-hidden="true"
      >
        ⚠️
      </span>

      <div>
        <h3>
          {language === "hi"
            ? "जानकारी लोड नहीं हो सकी"
            : "Unable to load information"}
        </h3>

        <p>{error}</p>

        <button
          type="button"
          className="crop-secondary-button crop-retry-button"
          onClick={handleRetry}
          disabled={loading}
        >
          {loading
            ? language === "hi"
              ? "कोशिश हो रही है..."
              : "Retrying..."
            : language === "hi"
            ? "दोबारा कोशिश करें"
            : "Try Again"}
        </button>
      </div>
    </div>
  </div>
)}

        {/* =========================
            LOADING
        ========================= */}

        {loading && (
          <section className="crop-loading-state">

            <div className="crop-spinner" />

            <p>
              {language === "hi"
                ? "फसल की जानकारी लोड हो रही है..."
                : "Loading crop information..."}
            </p>

          </section>
        )}

        {/* =========================
            RESULTS
        ========================= */}

        {!loading &&
          !selectedCrop &&
          crops.length > 0 && (
            <section className="crop-results-section">

              <div className="crop-section-heading">

                <div>
                  <h2>
                    {search.trim()
                      ? language === "hi"
                        ? "खोज परिणाम"
                        : "Search Results"
                      : language === "hi"
                      ? "सभी फसलें"
                      : "All Crops"}
                  </h2>

                  <p>
                    {crops.length}{" "}
                    {language === "hi"
                      ? "फसलें दिखाई जा रही हैं"
                      : "crops shown"}
                    {" • "}
                    {language === "hi"
                      ? `पेज ${page} / ${totalPages}`
                      : `Page ${page} of ${totalPages}`}
                  </p>
                </div>

              </div>

              <div className="crop-grid">

                {crops.map((crop) => (

                  <button
                    type="button"
                    className="crop-card"
                    key={crop._id}
                    onClick={() =>
                      setSelectedCrop(crop)
                    }
                  >

                   <div className="crop-card-image">

  {getCropImage(crop) ? (
    <>
      <img
        src={getCropImage(crop)}
        alt={
          crop?.image?.alt ||
          crop.name
        }
        loading="lazy"
        onError={handleCropImageError}
      />

      <div
        className="crop-image-placeholder crop-image-error-placeholder"
        style={{ display: "none" }}
        aria-hidden="true"
      >
        🌱
      </div>
    </>
  ) : (
    <div className="crop-image-placeholder">
      🌱
    </div>
  )}

</div>

                    <div className="crop-card-content">

                      <span className="crop-category">
                        {getCategory(
                          crop.category
                        )}
                      </span>

                      <h3>
                        {crop.name}
                      </h3>

                      {Array.isArray(
                        crop.localNames
                      ) &&
                        crop.localNames.length >
                          0 && (
                          <p className="crop-local-names">
                            {crop.localNames
                              .slice(0, 3)
                              .join(" • ")}
                          </p>
                        )}

                      <span className="crop-card-link">
                        {language === "hi"
                          ? "पूरी जानकारी देखें →"
                          : "View details →"}
                      </span>

                    </div>

                  </button>

                ))}

              </div>

              {totalPages > 1 && (
                <div className="crop-pagination">

                  <button
                    type="button"
                    className="crop-pagination-button"
                    onClick={handlePreviousPage}
                    disabled={
                      page <= 1 || loading
                    }
                  >
                    ←{" "}
                    {language === "hi"
                      ? "पिछला"
                      : "Previous"}
                  </button>

                  <div className="crop-pagination-info">
                    <strong>{page}</strong>
                    <span>{` / ${totalPages}`}</span>
                  </div>

                  <button
                    type="button"
                    className="crop-pagination-button"
                    onClick={handleNextPage}
                    disabled={
                      page >= totalPages ||
                      loading
                    }
                  >
                    {language === "hi"
                      ? "अगला"
                      : "Next"}{" "}
                    →
                  </button>

                </div>
              )}

            </section>
          )}

        {/* =========================
            NO RESULTS
        ========================= */}

        {!loading &&
  !error &&
  crops.length === 0 && (
    <section className="crop-empty-state">

      <div className="crop-empty-icon">
        🔎
      </div>

      <h2>
        {search.trim() || category
          ? language === "hi"
            ? "कोई फसल नहीं मिली"
            : "No crops found"
          : language === "hi"
          ? "फसल की जानकारी उपलब्ध नहीं है"
          : "No crop information available"}
      </h2>

      <p>
        {search.trim() || category
          ? language === "hi"
            ? "आपकी खोज या चुनी गई श्रेणी के अनुसार कोई फसल नहीं मिली। कृपया दूसरा नाम या श्रेणी आज़माएँ।"
            : "No crops matched your search or selected category. Try another crop name or category."
          : language === "hi"
          ? "अभी फसल की जानकारी प्रदर्शित नहीं की जा सकती।"
          : "Crop information cannot be displayed right now."}
      </p>

      {(search.trim() || category) && (
        <button
          type="button"
          className="crop-secondary-button"
          onClick={handleClearSearch}
        >
          {language === "hi"
            ? "फ़िल्टर साफ़ करें"
            : "Clear Filters"}
        </button>
      )}

    </section>
  )}

        {/* =========================
            DETAILS
        ========================= */}

        {selectedCrop && (
          <section className="crop-details-section">

            <button
              type="button"
              className="crop-details-back"
              onClick={() => setSelectedCrop(null)}
            >
              <span aria-hidden="true">←</span>{" "}
              {language === "hi" ? "फसल सूची पर वापस जाएँ" : "Back to Crop List"}
            </button>

            <article className="crop-details-card">

              {/* =========================
                  HERO
              ========================= */}

              <div className="crop-details-hero">

                <div className="crop-details-image">
                  {getCropImage(selectedCrop) ? (
                    <>
                      <img
                        src={getCropImage(selectedCrop)}
                        alt={
                          selectedCrop?.image?.alt ||
                          selectedCrop.name
                        }
                        onError={handleCropImageError}
                      />

                      <div
                        className="crop-image-placeholder large crop-image-error-placeholder"
                        style={{ display: "none" }}
                        aria-hidden="true"
                      >
                        🌱
                      </div>
                    </>
                  ) : (
                    <div className="crop-image-placeholder large">
                      🌱
                    </div>
                  )}

                  <div className="crop-image-overlay">
                    <span>
                      {language === "hi"
                        ? "फसल जानकारी"
                        : "Crop Information"}
                    </span>
                  </div>
                </div>

                <div className="crop-details-intro">

                  <div className="crop-details-category-row">
                    <span className="crop-category">
                      {getCategory(selectedCrop.category)}
                    </span>

                    {selectedCrop.durationDays?.min &&
                      selectedCrop.durationDays?.max && (
                        <span className="crop-duration-badge">
                          ⏱️{" "}
                          {selectedCrop.durationDays.min}–
                          {selectedCrop.durationDays.max}{" "}
                          {language === "hi" ? "दिन" : "days"}
                        </span>
                    )}
                  </div>

                  <h1>{selectedCrop.name}</h1>

                  {Array.isArray(selectedCrop.localNames) &&
                    selectedCrop.localNames.length > 0 && (
                      <p className="crop-local-names large">
                        {selectedCrop.localNames.join(" • ")}
                      </p>
                    )}

                  <p className="crop-description">
                    {selectedCrop.description ||
                      selectedCrop.generalInformation ||
                      (language === "hi"
                        ? "इस फसल की खेती संबंधी जानकारी उपलब्ध है।"
                        : "Farming information for this crop is available.")}
                  </p>

                  <div className="crop-hero-highlights">

                    {selectedCrop.waterRequirement && (
                      <div className="crop-hero-highlight">
                        <span aria-hidden="true">💧</span>
                        <div>
                          <small>
                            {language === "hi"
                              ? "पानी की आवश्यकता"
                              : "Water Requirement"}
                          </small>
                          <strong>
                            {getWaterRequirement(
                              selectedCrop.waterRequirement
                            )}
                          </strong>
                        </div>
                      </div>
                    )}

                    {selectedCrop.climate && (
                      <div className="crop-hero-highlight">
                        <span aria-hidden="true">🌤️</span>
                        <div>
                          <small>
                            {language === "hi"
                              ? "जलवायु"
                              : "Climate"}
                          </small>
                          <strong>{selectedCrop.climate}</strong>
                        </div>
                      </div>
                    )}

                  </div>

                </div>
              </div>

              {/* =========================
                  QUICK FACTS
              ========================= */}

              <div className="crop-facts-grid">

                {(selectedCrop?.temperature?.min !== undefined ||
                  selectedCrop?.temperature?.max !== undefined) && (
                  <div className="crop-fact">
                    <span aria-hidden="true">🌡️</span>
                    <div>
                      <small>
                        {language === "hi"
                          ? "उपयुक्त तापमान"
                          : "Suitable Temperature"}
                      </small>
                      <strong>
                        {selectedCrop?.temperature?.min ?? "—"}
                        {" – "}
                        {selectedCrop?.temperature?.max ?? "—"} °C
                      </strong>
                    </div>
                  </div>
                )}

                {(selectedCrop?.rainfall?.min !== undefined ||
                  selectedCrop?.rainfall?.max !== undefined) && (
                  <div className="crop-fact">
                    <span aria-hidden="true">🌧️</span>
                    <div>
                      <small>
                        {language === "hi"
                          ? "वर्षा"
                          : "Rainfall"}
                      </small>
                      <strong>
                        {selectedCrop?.rainfall?.min ?? "—"}
                        {" – "}
                        {selectedCrop?.rainfall?.max ?? "—"} mm
                      </strong>
                    </div>
                  </div>
                )}

                {(selectedCrop?.durationDays?.min !== undefined ||
                  selectedCrop?.durationDays?.max !== undefined) && (
                  <div className="crop-fact">
                    <span aria-hidden="true">📅</span>
                    <div>
                      <small>
                        {language === "hi"
                          ? "फसल अवधि"
                          : "Crop Duration"}
                      </small>
                      <strong>
                        {selectedCrop?.durationDays?.min ?? "—"}
                        {" – "}
                        {selectedCrop?.durationDays?.max ?? "—"}{" "}
                        {language === "hi" ? "दिन" : "days"}
                      </strong>
                    </div>
                  </div>
                )}

                {selectedCrop?.seedRate?.value !== undefined && (
                  <div className="crop-fact">
                    <span aria-hidden="true">🌾</span>
                    <div>
                      <small>
                        {language === "hi"
                          ? "बीज दर"
                          : "Seed Rate"}
                      </small>
                      <strong>
                        {selectedCrop.seedRate.value}{" "}
                        {selectedCrop.seedRate.unit || ""}
                      </strong>
                    </div>
                  </div>
                )}

              </div>

              {/* =========================
                  FARMING SNAPSHOT
              ========================= */}

              <div className="crop-information-section">

                <div className="crop-subsection-heading">
                  <div>
                    <span className="crop-subsection-icon">🌱</span>
                    <div>
                      <h2>
                        {language === "hi"
                          ? "खेती का संक्षिप्त विवरण"
                          : "Farming Snapshot"}
                      </h2>
                      <p>
                        {language === "hi"
                          ? "इस फसल के लिए प्रमुख खेती संबंधी जानकारी"
                          : "Key cultivation information for this crop"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="crop-information-grid">

                  {Array.isArray(selectedCrop.suitableSoils) &&
                    selectedCrop.suitableSoils.length > 0 && (
                      <div className="crop-info-box">
                        <h3>
                          <span aria-hidden="true">🌱</span>
                          {language === "hi"
                            ? "उपयुक्त मिट्टी"
                            : "Suitable Soil"}
                        </h3>
                        {renderArray(selectedCrop.suitableSoils)}
                      </div>
                    )}

                  {Array.isArray(selectedCrop.suitableSeasons) &&
                    selectedCrop.suitableSeasons.length > 0 && (
                      <div className="crop-info-box">
                        <h3>
                          <span aria-hidden="true">☀️</span>
                          {language === "hi"
                            ? "उपयुक्त मौसम"
                            : "Suitable Seasons"}
                        </h3>
                        {renderArray(selectedCrop.suitableSeasons)}
                      </div>
                    )}

                  {Array.isArray(selectedCrop.suitableRegions) &&
                    selectedCrop.suitableRegions.length > 0 && (
                      <div className="crop-info-box">
                        <h3>
                          <span aria-hidden="true">📍</span>
                          {language === "hi"
                            ? "उपयुक्त क्षेत्र"
                            : "Suitable Regions"}
                        </h3>
                        {renderArray(selectedCrop.suitableRegions)}
                      </div>
                    )}

                  {selectedCrop.climate && (
                    <div className="crop-info-box">
                      <h3>
                        <span aria-hidden="true">🌤️</span>
                        {language === "hi" ? "जलवायु" : "Climate"}
                      </h3>
                      <p>{selectedCrop.climate}</p>
                    </div>
                  )}

                  {Array.isArray(selectedCrop.sowingMonths) &&
                    selectedCrop.sowingMonths.length > 0 && (
                      <div className="crop-info-box">
                        <h3>
                          <span aria-hidden="true">📆</span>
                          {language === "hi"
                            ? "बुवाई के महीने"
                            : "Sowing Months"}
                        </h3>

                        <div className="crop-tag-list">
                          {selectedCrop.sowingMonths.map((month) => (
                            <span className="crop-tag" key={month}>
                              {getMonthName(month)}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                  {(selectedCrop?.spacing?.row !== undefined ||
                    selectedCrop?.spacing?.plant !== undefined) && (
                    <div className="crop-info-box">
                      <h3>
                        <span aria-hidden="true">📏</span>
                        {language === "hi" ? "दूरी" : "Spacing"}
                      </h3>
                      <p className="crop-large-value">
                        {selectedCrop?.spacing?.row ?? "—"}
                        {" × "}
                        {selectedCrop?.spacing?.plant ?? "—"}{" "}
                        {selectedCrop?.spacing?.unit || "cm"}
                      </p>
                    </div>
                  )}

                  {(selectedCrop?.expectedYield?.min !== undefined ||
                    selectedCrop?.expectedYield?.max !== undefined) && (
                    <div className="crop-info-box">
                      <h3>
                        <span aria-hidden="true">🌾</span>
                        {language === "hi"
                          ? "अपेक्षित उपज"
                          : "Expected Yield"}
                      </h3>
                      <p className="crop-large-value">
                        {selectedCrop?.expectedYield?.min ?? "—"}
                        {" – "}
                        {selectedCrop?.expectedYield?.max ?? "—"}{" "}
                        {selectedCrop?.expectedYield?.unit || ""}
                      </p>
                    </div>
                  )}

                </div>
              </div>

              {/* =========================
                  FARMING GUIDANCE
              ========================= */}

              <div className="crop-text-information">

                <div className="crop-subsection-heading compact">
                  <div>
                    <span className="crop-subsection-icon">🚜</span>
                    <div>
                      <h2>
                        {language === "hi"
                          ? "खेती संबंधी जानकारी"
                          : "Cultivation Guidance"}
                      </h2>
                      <p>
                        {language === "hi"
                          ? "बुवाई से कटाई तक महत्वपूर्ण जानकारी"
                          : "Important information from sowing to harvest"}
                      </p>
                    </div>
                  </div>
                </div>

                <CropTextSection
                  icon="🌱"
                  title={
                    language === "hi"
                      ? "सामान्य जानकारी"
                      : "General Information"
                  }
                  value={selectedCrop.generalInformation}
                />

                <CropTextSection
                  icon="🌾"
                  title={
                    language === "hi"
                      ? "बुवाई की जानकारी"
                      : "Sowing Information"
                  }
                  value={selectedCrop.sowingInfo}
                />

                <CropTextSection
                  icon="🧪"
                  title={
                    language === "hi"
                      ? "खाद की जानकारी"
                      : "Fertilizer Information"
                  }
                  value={selectedCrop.fertilizerInfo}
                />

                <CropTextSection
                  icon="💧"
                  title={
                    language === "hi"
                      ? "सिंचाई की जानकारी"
                      : "Irrigation Information"
                  }
                  value={selectedCrop.irrigationInfo}
                />

                <CropTextSection
                  icon="🐛"
                  title={
                    language === "hi"
                      ? "कीट की जानकारी"
                      : "Pest Information"
                  }
                  value={selectedCrop.pestInfo}
                />

                <CropTextSection
                  icon="🦠"
                  title={
                    language === "hi"
                      ? "रोग की जानकारी"
                      : "Disease Information"
                  }
                  value={selectedCrop.diseaseInfo}
                />

                <CropTextSection
                  icon="🛡️"
                  title={
                    language === "hi"
                      ? "रोकथाम"
                      : "Prevention"
                  }
                  value={selectedCrop.preventionInfo}
                />

                <CropTextSection
                  icon="🌾"
                  title={
                    language === "hi"
                      ? "कटाई की जानकारी"
                      : "Harvest Information"
                  }
                  value={selectedCrop.harvestInfo}
                />

              </div>

              {/* =========================
                  BACK TO LIST
              ========================= */}

              <div className="crop-details-footer">
                <button
                  type="button"
                  className="crop-secondary-button"
                  onClick={() => setSelectedCrop(null)}
                >
                  ←{" "}
                  {language === "hi"
                    ? "अन्य फसलें देखें"
                    : "Explore Other Crops"}
                </button>
              </div>

            </article>

          </section>
        )}

      </div>

    </main>
  );
};


/* =========================
   TEXT SECTION COMPONENT
========================= */

const CropTextSection = ({
  icon,
  title,
  value,
}) => {

  if (!value) {
    return null;
  }

  return (
    <section className="crop-text-box">

      <h3>
        <span aria-hidden="true">
          {icon}
        </span>

        {title}
      </h3>

      <p>
        {value}
      </p>

    </section>
  );
};


export default CropAdvice;