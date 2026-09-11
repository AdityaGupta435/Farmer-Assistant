import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useLanguage } from "../../context/LanguageContext";

import {
  getMyEligibleGovernmentSchemes,
} from "../../services/api/api";

import {
  saveGovernmentSchemesOffline,
  getGovernmentSchemesOffline,
} from "../../services/storage/offlineStorage";

import "./GovernmentSchemes.css";


function GovernmentSchemes() {
  const navigate = useNavigate();
  const { language } = useLanguage();

  /* =====================================================
     STATE
  ===================================================== */

  const [farms, setFarms] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [offline, setOffline] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");

  const [categoryFilter, setCategoryFilter] =
    useState("all");

  const [levelFilter, setLevelFilter] =
    useState("all");


  /* =====================================================
     TRANSLATIONS
  ===================================================== */

  const text = {
    hi: {
      title: "सरकारी योजनाएँ",

      subtitle:
        "आपके खेत और फसल के अनुसार उपलब्ध सरकारी योजनाएँ",

      back:
        "डैशबोर्ड पर वापस जाएँ",

      eligibleTitle:
        "आपके लिए पात्र योजनाएँ",

      eligibleSubtitle:
        "आपकी किसान प्रोफ़ाइल, खेत और फसल के आधार पर",

      loading:
        "सरकारी योजनाएँ लोड हो रही हैं...",

      error:
        "सरकारी योजनाएँ लोड नहीं हो सकीं।",

      retry:
        "दोबारा प्रयास करें",

      noFarm:
        "आपके खाते में अभी कोई खेत नहीं है।",

      noCrop:
        "आपके खेत में कोई सक्रिय फसल नहीं मिली।",

      noScheme:
        "आपके लिए अभी कोई पात्र योजना नहीं मिली।",

      noFilterResult:
        "आपकी खोज के अनुसार कोई योजना नहीं मिली।",

      benefit:
        "लाभ",

      eligibility:
        "पात्रता",

      documents:
        "आवश्यक दस्तावेज़",

      apply:
        "आवेदन करें",

      viewDetails:
        "विवरण देखें",

      central:
        "केंद्र सरकार",

      state:
        "राज्य सरकार",

      offline:
        "ऑफ़लाइन डेटा दिखाया जा रहा है",

      online:
        "जानकारी अपडेट है",

      farm:
        "खेत",

      crop:
        "फसल",

      season:
        "सीज़न",

      area:
        "क्षेत्रफल",

      hectare:
        "हेक्टेयर",

      acre:
        "एकड़",

      searchPlaceholder:
        "योजना खोजें...",

      category:
        "श्रेणी",

      allCategories:
        "सभी श्रेणियाँ",

      governmentLevel:
        "सरकार का स्तर",

      allLevels:
        "सभी योजनाएँ",

      centralLevel:
        "केंद्र सरकार",

      stateLevel:
        "राज्य सरकार",

      clearFilters:
        "फ़िल्टर हटाएँ",

      schemesShown:
        "योजनाएँ दिखाई जा रही हैं",

      farmerType:
        "किसान प्रकार",

      eligible:
        "आपके लिए पात्र",

      activeCrops:
        "सक्रिय फसलें",
    },

    en: {
      title:
        "Government Schemes",

      subtitle:
        "Government schemes available based on your farms and crops",

      back:
        "Back to Dashboard",

      eligibleTitle:
        "Schemes for You",

      eligibleSubtitle:
        "Based on your farmer profile, farms and crops",

      loading:
        "Loading government schemes...",

      error:
        "Government schemes could not be loaded.",

      retry:
        "Try Again",

      noFarm:
        "No farm is currently available in your account.",

      noCrop:
        "No active crop was found for your farms.",

      noScheme:
        "No eligible scheme was found for you right now.",

      noFilterResult:
        "No scheme matches your search.",

      benefit:
        "Benefit",

      eligibility:
        "Eligibility",

      documents:
        "Required Documents",

      apply:
        "Apply",

      viewDetails:
        "View Details",

      central:
        "Central Government",

      state:
        "State Government",

      offline:
        "Showing offline data",

      online:
        "Information is up to date",

      farm:
        "Farm",

      crop:
        "Crop",

      season:
        "Season",

      area:
        "Area",

      hectare:
        "hectare",

      acre:
        "acre",

      searchPlaceholder:
        "Search schemes...",

      category:
        "Category",

      allCategories:
        "All Categories",

      governmentLevel:
        "Government Level",

      allLevels:
        "All Schemes",

      centralLevel:
        "Central Government",

      stateLevel:
        "State Government",

      clearFilters:
        "Clear Filters",

      schemesShown:
        "schemes shown",

      farmerType:
        "Farmer Type",

      eligible:
        "Eligible for You",

      activeCrops:
        "Active Crops",
    },
  };


  const t = text[language] || text.en;


  /* =====================================================
     LOAD SCHEMES
  ===================================================== */

  const loadSchemes = async () => {
  try {
    setLoading(true);
    setError("");

    const result =
      await getMyEligibleGovernmentSchemes();

    if (
      !result ||
      !result.success
    ) {
      throw new Error(
        result?.message || t.error
      );
    }

    const farmsData =
      Array.isArray(result.farms)
        ? result.farms
        : [];

    setFarms(farmsData);

    setOffline(
      Boolean(result.offline)
    );

    /*
     * Save the complete eligible-scheme
     * response for offline use.
     */
    if (!result.offline) {
      try {
        await saveGovernmentSchemesOffline(
          farmsData
        );
      } catch (cacheError) {
        console.warn(
          "Government schemes cache save failed:",
          cacheError
        );
      }
    }

  } catch (err) {
    console.warn(
      "Government schemes API unavailable. Trying offline cache..."
    );

    try {
      const cachedFarms =
        await getGovernmentSchemesOffline();

      if (
        Array.isArray(cachedFarms) &&
        cachedFarms.length > 0
      ) {
        setFarms(cachedFarms);
        setOffline(true);
        setError("");
        return;
      }
    } catch (cacheError) {
      console.error(
        "Government schemes offline cache error:",
        cacheError
      );
    }

    console.error(
      "Government schemes loading error:",
      err
    );

    setError(
      err?.message || t.error
    );

    setFarms([]);
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
    loadSchemes();
  }, []);


  /* =====================================================
     UNIQUE ELIGIBLE SCHEMES
  ===================================================== */

  const eligibleSchemes = useMemo(() => {
    const schemeMap = new Map();

    farms.forEach((farmResult) => {
      const crops =
        farmResult?.crops || [];

      crops.forEach((cropResult) => {
        const schemes =
          cropResult?.schemes || [];

        schemes.forEach((scheme) => {
          const schemeId =
            scheme?.scheme?.id ||
            scheme?._id;

          if (!schemeId) {
            return;
          }

          const key =
            String(schemeId);

          if (!schemeMap.has(key)) {
            schemeMap.set(
              key,
              scheme
            );
          }
        });
      });
    });

    return Array.from(
      schemeMap.values()
    );
  }, [farms]);


  /* =====================================================
     CATEGORY OPTIONS
  ===================================================== */

  const categoryOptions = useMemo(() => {
    return [
      ...new Set(
        eligibleSchemes
          .map(
            (scheme) =>
              scheme?.category ||
              scheme?.scheme?.category
          )
          .filter(Boolean)
      ),
    ];
  }, [eligibleSchemes]);


  /* =====================================================
     LEVEL OPTIONS
  ===================================================== */

  const levelOptions = useMemo(() => {
    return [
      ...new Set(
        eligibleSchemes
          .map(
            (scheme) =>
              scheme?.level ||
              scheme?.scheme?.level
          )
          .filter(Boolean)
      ),
    ];
  }, [eligibleSchemes]);


  /* =====================================================
     FILTERED SCHEMES
  ===================================================== */

  const filteredSchemes = useMemo(() => {
    const query =
      searchQuery
        .trim()
        .toLowerCase();

    return eligibleSchemes.filter(
      (scheme) => {
        const schemeData =
          scheme?.scheme || scheme;

        const searchableText = [
          schemeData?.name,
          schemeData?.shortName,
          schemeData?.description,
          schemeData?.category,
          schemeData?.level,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        const matchesSearch =
          !query ||
          searchableText.includes(query);

        const matchesCategory =
          categoryFilter === "all" ||
          schemeData?.category ===
            categoryFilter;

        const matchesLevel =
          levelFilter === "all" ||
          schemeData?.level ===
            levelFilter;

        return (
          matchesSearch &&
          matchesCategory &&
          matchesLevel
        );
      }
    );
  }, [
    eligibleSchemes,
    searchQuery,
    categoryFilter,
    levelFilter,
  ]);


  /* =====================================================
     FARM/CROP COUNTS
  ===================================================== */

  const farmCount =
    farms.length;

  const activeCropCount =
    farms.reduce(
      (total, farm) =>
        total +
        (farm?.crops?.length || 0),
      0
    );


  /* =====================================================
     SCHEME HELPERS
  ===================================================== */

  const getSchemeData = (scheme) =>
    scheme?.scheme || scheme;


  const getSchemeId = (scheme) =>
    scheme?.scheme?.id ||
    scheme?._id;


  const getSchemeLevelLabel =
    (scheme) => {
      const schemeData =
        getSchemeData(scheme);

      return schemeData?.level === "state"
        ? t.state
        : t.central;
    };


  const formatCategory = (category) => {
    if (!category) {
      return "";
    }

    return category
      .replaceAll("_", " ")
      .replace(/\b\w/g, (char) =>
        char.toUpperCase()
      );
  };


  const formatBenefitAmount =
    (scheme) => {
      const schemeData =
        getSchemeData(scheme);

      const amount =
        schemeData?.benefits?.amount;

      const unit =
        schemeData?.benefits?.amountUnit;

      if (
        amount === null ||
        amount === undefined
      ) {
        return "";
      }

      const formattedAmount =
        typeof amount === "number"
          ? amount.toLocaleString(
              "en-IN"
            )
          : amount;

      return `${formattedAmount} ${
        unit || ""
      }`.trim();
    };


  /* =====================================================
     CLEAR FILTERS
  ===================================================== */

  const clearFilters = () => {
    setSearchQuery("");
    setCategoryFilter("all");
    setLevelFilter("all");
  };


  /* =====================================================
     BACK
  ===================================================== */

  const handleBack = () => {
    navigate("/dashboard");
  };


  /* =====================================================
     SCHEME DETAILS
  ===================================================== */

  const handleSchemeDetails = (
    scheme
  ) => {
    const id =
      getSchemeId(scheme);

    if (!id) {
      return;
    }

    navigate(
      `/government-schemes/${id}`
    );
  };


  /* =====================================================
     LOADING
  ===================================================== */

  if (loading) {
    return (
      <main className="government-schemes-page">
        <div className="government-schemes-container">

          <button
            type="button"
            className="government-schemes-back"
            onClick={handleBack}
          >
            <span aria-hidden="true">
              ←
            </span>

            {t.back}
          </button>

          <div className="government-schemes-loading">

            <div
              className="government-schemes-spinner"
              aria-hidden="true"
            />

            <p>
              {t.loading}
            </p>

          </div>

        </div>
      </main>
    );
  }


  /* =====================================================
     ERROR
  ===================================================== */

  if (error) {
    return (
      <main className="government-schemes-page">
        <div className="government-schemes-container">

          <button
            type="button"
            className="government-schemes-back"
            onClick={handleBack}
          >
            <span aria-hidden="true">
              ←
            </span>

            {t.back}
          </button>

          <div className="government-schemes-error">

            <div
              className="government-schemes-error-icon"
              aria-hidden="true"
            >
              !
            </div>

            <h2>
              {t.error}
            </h2>

            <p>
              {error}
            </p>

            <button
              type="button"
              className="government-schemes-retry"
              onClick={loadSchemes}
            >
              {t.retry}
            </button>

          </div>

        </div>
      </main>
    );
  }


  /* =====================================================
     MAIN UI
  ===================================================== */

  return (
    <main className="government-schemes-page">

      <div className="government-schemes-container">

        {/* =============================================
            BACK
        ============================================= */}

        <button
          type="button"
          className="government-schemes-back"
          onClick={handleBack}
        >
          <span aria-hidden="true">
            ←
          </span>

          {t.back}
        </button>


        {/* =============================================
            HEADER
        ============================================= */}

        <header className="government-schemes-header">

          <div className="government-schemes-header-icon">
            🏛️
          </div>

          <div>

            <h1>
              {t.title}
            </h1>

            <p>
              {t.subtitle}
            </p>

          </div>

        </header>


        {/* =============================================
            STATUS
        ============================================= */}

        <div
          className={`government-schemes-status ${
            offline
              ? "is-offline"
              : "is-online"
          }`}
        >
          <span
            className="government-schemes-status-dot"
            aria-hidden="true"
          />

          <span>
            {offline
              ? t.offline
              : t.online}
          </span>
        </div>


        {/* =============================================
            FARM SUMMARY
        ============================================= */}

        {(farmCount > 0 ||
          activeCropCount > 0) && (

          <section className="government-schemes-summary">

            <div className="government-schemes-summary-card">

              <span
                className="government-schemes-summary-icon"
                aria-hidden="true"
              >
                🌾
              </span>

              <div>
                <strong>
                  {farmCount}
                </strong>

                <span>
                  {t.farm}
                </span>
              </div>

            </div>


            <div className="government-schemes-summary-card">

              <span
                className="government-schemes-summary-icon"
                aria-hidden="true"
              >
                🌱
              </span>

              <div>
                <strong>
                  {activeCropCount}
                </strong>

                <span>
                  {t.activeCrops}
                </span>
              </div>

            </div>


            <div className="government-schemes-summary-card">

              <span
                className="government-schemes-summary-icon"
                aria-hidden="true"
              >
                ✓
              </span>

              <div>
                <strong>
                  {eligibleSchemes.length}
                </strong>

                <span>
                  {t.eligible}
                </span>
              </div>

            </div>

          </section>
        )}


        {/* =============================================
            NO FARM
        ============================================= */}

        {farmCount === 0 && (

          <div className="government-schemes-notice">

            <div
              className="government-schemes-notice-icon"
              aria-hidden="true"
            >
              🌾
            </div>

            <div>
              <strong>
                {t.noFarm}
              </strong>

              <p>
                {t.noCrop}
              </p>
            </div>

          </div>

        )}


        {/* =============================================
            FILTER SECTION
        ============================================= */}

        <section
          className="government-schemes-filters"
          aria-label={t.title}
        >

          {/* SEARCH */}

          <div className="government-schemes-search">

            <span
              aria-hidden="true"
              className="government-schemes-search-icon"
            >
              🔍
            </span>

            <input
              type="search"
              value={searchQuery}
              onChange={(event) =>
                setSearchQuery(
                  event.target.value
                )
              }
              placeholder={
                t.searchPlaceholder
              }
              aria-label={
                t.searchPlaceholder
              }
            />

            {searchQuery && (
              <button
                type="button"
                className="government-schemes-search-clear"
                onClick={() =>
                  setSearchQuery("")
                }
                aria-label={
                  t.clearFilters
                }
              >
                ×
              </button>
            )}

          </div>


          {/* FILTER CONTROLS */}

          <div className="government-schemes-filter-row">

            <div className="government-schemes-filter-field">

              <label htmlFor="scheme-category">
                {t.category}
              </label>

              <select
                id="scheme-category"
                value={categoryFilter}
                onChange={(event) =>
                  setCategoryFilter(
                    event.target.value
                  )
                }
              >
                <option value="all">
                  {t.allCategories}
                </option>

                {categoryOptions.map(
                  (category) => (
                    <option
                      key={category}
                      value={category}
                    >
                      {formatCategory(
                        category
                      )}
                    </option>
                  )
                )}

              </select>

            </div>


            <div className="government-schemes-filter-field">

              <label htmlFor="scheme-level">
                {t.governmentLevel}
              </label>

              <select
                id="scheme-level"
                value={levelFilter}
                onChange={(event) =>
                  setLevelFilter(
                    event.target.value
                  )
                }
              >

                <option value="all">
                  {t.allLevels}
                </option>

                {levelOptions.map(
                  (level) => (
                    <option
                      key={level}
                      value={level}
                    >
                      {level === "central"
                        ? t.centralLevel
                        : level === "state"
                        ? t.stateLevel
                        : level}
                    </option>
                  )
                )}

              </select>

            </div>


            {(searchQuery ||
              categoryFilter !== "all" ||
              levelFilter !== "all") && (

              <button
                type="button"
                className="government-schemes-clear"
                onClick={clearFilters}
              >
                {t.clearFilters}
              </button>

            )}

          </div>

        </section>


        {/* =============================================
            RESULT COUNT
        ============================================= */}

        <div className="government-schemes-result-header">

          <div>

            <strong>
              {filteredSchemes.length}
            </strong>

            <span>
              {" "}
              {t.schemesShown}
            </span>

          </div>

        </div>


        {/* =============================================
            NO SCHEMES
        ============================================= */}

        {eligibleSchemes.length === 0 && (

          <div className="government-schemes-empty">

            <div
              className="government-schemes-empty-icon"
              aria-hidden="true"
            >
              📋
            </div>

            <h2>
              {t.noScheme}
            </h2>

            <p>
              {t.eligibleSubtitle}
            </p>

          </div>

        )}


        {/* =============================================
            NO FILTER RESULT
        ============================================= */}

        {eligibleSchemes.length > 0 &&
          filteredSchemes.length === 0 && (

          <div className="government-schemes-empty">

            <div
              className="government-schemes-empty-icon"
              aria-hidden="true"
            >
              🔍
            </div>

            <h2>
              {t.noFilterResult}
            </h2>

            <button
              type="button"
              className="government-schemes-retry"
              onClick={clearFilters}
            >
              {t.clearFilters}
            </button>

          </div>

        )}


        {/* =============================================
            SCHEME CARDS
        ============================================= */}

        {filteredSchemes.length > 0 && (

          <section
            className="government-schemes-list"
            aria-label={t.eligibleTitle}
          >

            {filteredSchemes.map(
              (scheme) => {

                const schemeData =
                  getSchemeData(scheme);

                const schemeId =
                  getSchemeId(scheme);

                const benefitAmount =
                  formatBenefitAmount(
                    scheme
                  );

                const benefits =
                  schemeData?.benefits;

                const description =
                  schemeData?.description;

                const documents =
                  schemeData
                    ?.documentsRequired || [];

                return (
                  <article
                    key={schemeId}
                    className="government-scheme-card"
                  >

                    {/* =================================
                        CARD HEADER
                    ================================= */}

                    <div className="government-scheme-card-header">

                      <div className="government-scheme-card-title">

                        <div
                          className="government-scheme-card-icon"
                          aria-hidden="true"
                        >
                          🇮🇳
                        </div>

                        <div>

                          <span className="government-scheme-level">
                            {getSchemeLevelLabel(
                              scheme
                            )}
                          </span>

                          <h2>
                            {schemeData?.name ||
                              schemeData?.shortName ||
                              "Government Scheme"}
                          </h2>

                          {schemeData?.shortName && (
                            <span className="government-scheme-short-name">
                              {schemeData.shortName}
                            </span>
                          )}

                        </div>

                      </div>


                      <span className="government-scheme-eligible-badge">
                        ✓ {t.eligible}
                      </span>

                    </div>


                    {/* =================================
                        CATEGORY
                    ================================= */}

                    {schemeData?.category && (

                      <div className="government-scheme-category">

                        {formatCategory(
                          schemeData.category
                        )}

                      </div>

                    )}


                    {/* =================================
                        DESCRIPTION
                    ================================= */}

                    {description && (

                      <p className="government-scheme-description">
                        {description}
                      </p>

                    )}


                    {/* =================================
                        BENEFITS
                    ================================= */}

                    {benefits && (

                      <div className="government-scheme-benefits">

                        <div className="government-scheme-section-title">
                          <span aria-hidden="true">
                            💰
                          </span>

                          {t.benefit}
                        </div>

                        {benefits.description && (
                          <p>
                            {benefits.description}
                          </p>
                        )}

                        {benefitAmount && (
                          <strong className="government-scheme-benefit-amount">
                            {benefitAmount}
                          </strong>
                        )}

                      </div>

                    )}


                    {/* =================================
                        ELIGIBILITY
                    ================================= */}

                    {scheme?.eligibility && (

                      <div className="government-scheme-eligibility">

                        <div className="government-scheme-section-title">
                          <span aria-hidden="true">
                            ✓
                          </span>

                          {t.eligibility}
                        </div>

                        <div className="government-scheme-eligibility-grid">

                          {scheme?.eligibility
                            ?.summary
                            ?.farmerType !==
                            false && (
                            <span>
                              👨‍🌾{" "}
                              {t.farmerType}
                            </span>
                          )}

                          {scheme?.eligibility
                            ?.summary
                            ?.crop !==
                            false && (
                            <span>
                              🌱{" "}
                              {t.crop}
                            </span>
                          )}

                          {scheme?.eligibility
                            ?.summary
                            ?.landHolding !==
                            false && (
                            <span>
                              🌾{" "}
                              {t.area}
                            </span>
                          )}

                          {scheme?.eligibility
                            ?.summary
                            ?.state !==
                            false && (
                            <span>
                              📍{" "}
                              {t.state}
                            </span>
                          )}

                        </div>

                      </div>

                    )}


                    {/* =================================
                        DOCUMENTS
                    ================================= */}

                    {documents.length > 0 && (

                      <div className="government-scheme-documents">

                        <div className="government-scheme-section-title">
                          <span aria-hidden="true">
                            📄
                          </span>

                          {t.documents}
                        </div>

                        <div className="government-scheme-document-list">

                          {documents
                            .slice(0, 4)
                            .map(
                              (
                                document,
                                index
                              ) => (
                                <span
                                  key={`${schemeId}-document-${index}`}
                                  className="government-scheme-document"
                                >
                                  {document}
                                </span>
                              )
                            )}

                        </div>

                      </div>

                    )}


                    {/* =================================
                        ACTIONS
                    ================================= */}

                    <div className="government-scheme-card-actions">

                      <button
                        type="button"
                        className="government-scheme-details"
                        onClick={() =>
                          handleSchemeDetails(
                            scheme
                          )
                        }
                      >
                        {t.viewDetails}

                        <span aria-hidden="true">
                          →
                        </span>
                      </button>


                      {schemeData
                        ?.application
                        ?.officialUrl && (

                        <a
                          href={
                            schemeData
                              .application
                              .applicationUrl ||
                            schemeData
                              .application
                              .officialUrl
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className="government-scheme-apply"
                          onClick={(event) =>
                            event.stopPropagation()
                          }
                        >
                          {t.apply}

                          <span aria-hidden="true">
                            ↗
                          </span>
                        </a>

                      )}

                    </div>

                  </article>
                );
              }
            )}

          </section>

        )}


        {/* =============================================
            FARM/CROP SOURCE INFO
        ============================================= */}

        {farms.length > 0 && (

          <section className="government-schemes-farm-info">

            <div className="government-schemes-farm-info-header">

              <div>
                <h2>
                  {t.eligibleTitle}
                </h2>

                <p>
                  {t.eligibleSubtitle}
                </p>
              </div>

            </div>


            {farms.map(
              (farmResult, index) => {

                const farm =
                  farmResult?.farm;

                const crops =
                  farmResult?.crops || [];

                return (
                  <div
                    key={
                      farm?.id ||
                      farm?.name ||
                      index
                    }
                    className="government-scheme-farm-row"
                  >

                    <div className="government-scheme-farm-main">

                      <strong>
                        {farm?.name ||
                          t.farm}
                      </strong>

                      {farm?.area && (
                        <span>
                          {t.area}:{" "}
                          {farm.area.value}{" "}
                          {farm.area.unit ===
                          "hectare"
                            ? t.hectare
                            : t.acre}
                        </span>
                      )}

                    </div>


                    <div className="government-scheme-farm-crops">

                      {crops.map(
                        (cropResult) => (
                          <span
                            key={
                              cropResult
                                ?.farmCropId
                            }
                            className="government-scheme-crop-pill"
                          >
                            🌱{" "}
                            {cropResult
                              ?.crop
                              ?.name ||
                              t.crop}

                            {cropResult
                              ?.season
                              ? ` · ${cropResult.season}`
                              : ""}
                          </span>
                        )
                      )}

                    </div>

                  </div>
                );
              }
            )}

          </section>

        )}

      </div>

    </main>
  );
}


export default GovernmentSchemes;