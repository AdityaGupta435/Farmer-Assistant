import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { useLanguage } from "../../context/LanguageContext";

import {
  getGovernmentSchemeById,
} from "../../services/api/api";

import "./GovernmentSchemeDetails.css";


function GovernmentSchemeDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { language } = useLanguage();

  const [scheme, setScheme] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  /* =====================================================
     TRANSLATIONS
  ===================================================== */

  const text = {
    hi: {
      back: "वापस जाएँ",

      loading:
        "योजना की जानकारी लोड हो रही है...",

      error:
        "योजना की जानकारी लोड नहीं हो सकी।",

      retry:
        "दोबारा प्रयास करें",

      notFound:
        "योजना नहीं मिली।",

      central:
        "केंद्र सरकार",

      state:
        "राज्य सरकार",

      benefits:
        "योजना के लाभ",

      eligibility:
        "पात्रता",

      farmerTypes:
        "किसान / लाभार्थी प्रकार",

      socialCategories:
        "सामाजिक श्रेणी",

      landHolding:
        "भूमि क्षेत्र",

      crops:
        "पात्र फसलें",

      states:
        "पात्र राज्य",

      seasons:
        "पात्र मौसम",

      conditions:
        "विशेष शर्तें",

      documents:
        "आवश्यक दस्तावेज़",

      application:
        "आवेदन कैसे करें",

      applicationUrl:
        "ऑनलाइन आवेदन",

      officialWebsite:
        "आधिकारिक वेबसाइट",

      source:
        "आधिकारिक स्रोत",

      verified:
        "अंतिम सत्यापन",

      active:
        "सक्रिय योजना",

      inactive:
        "वर्तमान में निष्क्रिय",

      allIndia:
        "सभी राज्य",

      allCrops:
        "सभी पात्र फसलें",

      allFarmerTypes:
        "सभी पात्र किसान",

      noInformation:
        "जानकारी उपलब्ध नहीं है",

      requiredSchemes:
        "पहले आवश्यक योजनाएँ",

      hectares:
        "हेक्टेयर",

      acres:
        "एकड़",

      min:
        "न्यूनतम",

      max:
        "अधिकतम",

      applyNow:
        "अभी आवेदन करें",

      visitWebsite:
        "आधिकारिक वेबसाइट खोलें",

      description:
        "योजना का विवरण",
    },

    en: {
      back: "Back",

      loading:
        "Loading scheme information...",

      error:
        "Scheme information could not be loaded.",

      retry:
        "Try Again",

      notFound:
        "Scheme not found.",

      central:
        "Central Government",

      state:
        "State Government",

      benefits:
        "Scheme Benefits",

      eligibility:
        "Eligibility",

      farmerTypes:
        "Farmer / Beneficiary Type",

      socialCategories:
        "Social Category",

      landHolding:
        "Land Holding",

      crops:
        "Eligible Crops",

      states:
        "Eligible States",

      seasons:
        "Eligible Seasons",

      conditions:
        "Special Conditions",

      documents:
        "Required Documents",

      application:
        "How to Apply",

      applicationUrl:
        "Online Application",

      officialWebsite:
        "Official Website",

      source:
        "Official Source",

      verified:
        "Last Verified",

      active:
        "Active Scheme",

      inactive:
        "Currently Inactive",

      allIndia:
        "All States",

      allCrops:
        "All Eligible Crops",

      allFarmerTypes:
        "All Eligible Farmers",

      noInformation:
        "Information not available",

      requiredSchemes:
        "Required Schemes First",

      hectares:
        "hectare",

      acres:
        "acre",

      min:
        "Minimum",

      max:
        "Maximum",

      applyNow:
        "Apply Now",

      visitWebsite:
        "Open Official Website",

      description:
        "Scheme Description",
    },
  };


  const t = text[language] || text.en;


  /* =====================================================
     LOAD SCHEME
  ===================================================== */

  const loadScheme = async () => {
    try {
      setLoading(true);
      setError("");

      const result =
        await getGovernmentSchemeById(id);

      if (!result?.success) {
        throw new Error(
          result?.message || t.error
        );
      }

      setScheme(
        result.scheme || null
      );

    } catch (err) {
      console.error(
        "Government scheme details error:",
        err
      );

      setScheme(null);

      setError(
        err?.message || t.error
      );

    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    if (id) {
      loadScheme();
    }
  }, [id]);


  /* =====================================================
     HELPERS
  ===================================================== */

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


  const formatDate = (date) => {
    if (!date) {
      return "";
    }

    const parsedDate =
      new Date(date);

    if (
      Number.isNaN(
        parsedDate.getTime()
      )
    ) {
      return String(date);
    }

    return parsedDate.toLocaleDateString(
      language === "hi"
        ? "hi-IN"
        : "en-IN",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    );
  };


  const normalizeArray = (value) => {
    if (!Array.isArray(value)) {
      return [];
    }

    return value.filter(
      (item) =>
        item !== null &&
        item !== undefined &&
        String(item).trim() !== ""
    );
  };


  const getDisplayValue = (value) => {
    if (
      value === null ||
      value === undefined ||
      value === ""
    ) {
      return null;
    }

    return value;
  };


  const getFarmerTypeLabel = (
    farmerType
  ) => {
    if (!farmerType) {
      return "";
    }

    return farmerType
      .replaceAll("_", " ")
      .replace(/\b\w/g, (char) =>
        char.toUpperCase()
      );
  };


  const getSocialCategoryLabel = (
    category
  ) => {
    if (!category) {
      return "";
    }

    const labels = {
      general:
        language === "hi"
          ? "सामान्य"
          : "General",

      sc: "SC",

      st: "ST",

      obc: "OBC",

      other:
        language === "hi"
          ? "अन्य"
          : "Other",
    };

    return (
      labels[category] ||
      category
    );
  };


  const getCropLabel = (crop) => {
    if (
      crop === null ||
      crop === undefined
    ) {
      return "";
    }

    if (
      typeof crop === "string"
    ) {
      return crop;
    }

    return (
      crop?.name ||
      crop?.cropName ||
      crop?.localName ||
      ""
    );
  };


  const getApplicationUrl = () => {
    return (
      scheme?.application
        ?.applicationUrl ||
      scheme?.application
        ?.officialUrl ||
      ""
    );
  };


  const getOfficialUrl = () => {
    return (
      scheme?.source?.url ||
      scheme?.application
        ?.officialUrl ||
      ""
    );
  };


  /* =====================================================
     BACK
  ===================================================== */

  const handleBack = () => {
    navigate(-1);
  };


  /* =====================================================
     LOADING
  ===================================================== */

  if (loading) {
    return (
      <main className="government-scheme-details-page">

        <div className="government-scheme-details-container">

          <button
            type="button"
            className="government-scheme-details-back"
            onClick={handleBack}
          >
            <span aria-hidden="true">
              ←
            </span>

            {t.back}
          </button>


          <div className="government-scheme-details-loading">

            <div
              className="government-scheme-details-spinner"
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

  if (error || !scheme) {
    return (
      <main className="government-scheme-details-page">

        <div className="government-scheme-details-container">

          <button
            type="button"
            className="government-scheme-details-back"
            onClick={handleBack}
          >
            <span aria-hidden="true">
              ←
            </span>

            {t.back}
          </button>


          <div className="government-scheme-details-error">

            <div
              className="government-scheme-details-error-icon"
              aria-hidden="true"
            >
              !
            </div>

            <h1>
              {error || t.notFound}
            </h1>

            <button
              type="button"
              className="government-scheme-details-retry"
              onClick={loadScheme}
            >
              {t.retry}
            </button>

          </div>

        </div>

      </main>
    );
  }


  /* =====================================================
     DATA
  ===================================================== */

  const eligibility =
    scheme?.eligibility || {};

  const benefits =
    scheme?.benefits || {};

  const documents =
    normalizeArray(
      scheme?.documentsRequired
    );

  const farmerTypes =
    normalizeArray(
      eligibility?.farmerTypes
    );

  const socialCategories =
    normalizeArray(
      eligibility?.socialCategories
    );

  const crops =
    normalizeArray(
      eligibility?.crops
    );

  const states =
    normalizeArray(
      eligibility?.states
    );

  const seasons =
    normalizeArray(
      eligibility?.seasons
    );

  const conditions =
    normalizeArray(
      eligibility?.conditions
    );

  const requiredSchemes =
    normalizeArray(
      eligibility
        ?.dependencies
        ?.requiredSchemes
    );

  const hasLandHolding =
    eligibility?.landHolding &&
    (
      eligibility.landHolding.min !==
        undefined ||
      eligibility.landHolding.max !==
        undefined
    );


  const applicationUrl =
    getApplicationUrl();

  const officialUrl =
    getOfficialUrl();


  /* =====================================================
     MAIN UI
  ===================================================== */

  return (
    <main className="government-scheme-details-page">

      <div className="government-scheme-details-container">

        {/* =============================================
            BACK
        ============================================= */}

        <button
          type="button"
          className="government-scheme-details-back"
          onClick={handleBack}
        >
          <span aria-hidden="true">
            ←
          </span>

          {t.back}
        </button>


        {/* =============================================
            HERO
        ============================================= */}

        <section className="government-scheme-details-hero">

          <div className="government-scheme-details-hero-top">

            <div className="government-scheme-details-icon">
              🇮🇳
            </div>

            <div className="government-scheme-details-hero-content">

              <div className="government-scheme-details-badges">

                <span className="government-scheme-details-level-badge">

                  {scheme.level === "state"
                    ? t.state
                    : t.central}

                </span>

                {scheme.isActive !==
                  false && (
                  <span className="government-scheme-details-active-badge">
                    ✓ {t.active}
                  </span>
                )}

              </div>


              <h1>
                {scheme.name ||
                  scheme.shortName ||
                  t.notFound}
              </h1>


              {scheme.shortName && (
                <p className="government-scheme-details-short-name">
                  {scheme.shortName}
                </p>
              )}


              {scheme.category && (
                <span className="government-scheme-details-category">
                  {formatCategory(
                    scheme.category
                  )}
                </span>
              )}

            </div>

          </div>


          {/* STATE */}

          {scheme.level === "state" &&
            scheme.state && (

            <div className="government-scheme-details-location">

              <span aria-hidden="true">
                📍
              </span>

              {scheme.state}

            </div>

          )}

        </section>


        {/* =============================================
            DESCRIPTION
        ============================================= */}

        {getDisplayValue(
          scheme.description
        ) && (

          <section className="government-scheme-details-section">

            <div className="government-scheme-details-section-heading">

              <span
                className="government-scheme-details-section-icon"
                aria-hidden="true"
              >
                ℹ️
              </span>

              <h2>
                {t.description}
              </h2>

            </div>

            <p className="government-scheme-details-description">
              {scheme.description}
            </p>

          </section>

        )}


        {/* =============================================
            BENEFITS
        ============================================= */}

        <section className="government-scheme-details-section">

          <div className="government-scheme-details-section-heading">

            <span
              className="government-scheme-details-section-icon"
              aria-hidden="true"
            >
              💰
            </span>

            <h2>
              {t.benefits}
            </h2>

          </div>


          {benefits.description && (
            <p className="government-scheme-details-description">
              {benefits.description}
            </p>
          )}


          <div className="government-scheme-details-benefit-grid">

            {benefits.amount !==
              undefined &&
              benefits.amount !==
                null && (

              <div className="government-scheme-details-benefit-card">

                <span>
                  {t.benefits}
                </span>

                <strong>
                  {typeof benefits.amount ===
                  "number"
                    ? benefits.amount.toLocaleString(
                        "en-IN"
                      )
                    : benefits.amount}

                  {benefits.amountUnit
                    ? ` ${benefits.amountUnit}`
                    : ""}
                </strong>

              </div>

            )}


            {benefits.coverage && (

              <div className="government-scheme-details-benefit-card">

                <span>
                  {language === "hi"
                    ? "कवरेज"
                    : "Coverage"}
                </span>

                <strong>
                  {benefits.coverage}
                </strong>

              </div>

            )}


            {benefits.subsidyPercentage !==
              undefined &&
              benefits.subsidyPercentage !==
                null && (

              <div className="government-scheme-details-benefit-card">

                <span>
                  {language === "hi"
                    ? "सब्सिडी"
                    : "Subsidy"}
                </span>

                <strong>
                  {benefits.subsidyPercentage}%
                </strong>

              </div>

            )}

          </div>


          {benefits.items &&
            Array.isArray(
              benefits.items
            ) && (

            <ul className="government-scheme-details-list">

              {benefits.items.map(
                (item, index) => (
                  <li
                    key={`benefit-${index}`}
                  >
                    <span aria-hidden="true">
                      ✓
                    </span>

                    {typeof item ===
                    "string"
                      ? item
                      : item?.description ||
                        item?.name ||
                        JSON.stringify(
                          item
                        )}
                  </li>
                )
              )}

            </ul>

          )}

        </section>


        {/* =============================================
            ELIGIBILITY
        ============================================= */}

        <section className="government-scheme-details-section">

          <div className="government-scheme-details-section-heading">

            <span
              className="government-scheme-details-section-icon"
              aria-hidden="true"
            >
              ✓
            </span>

            <h2>
              {t.eligibility}
            </h2>

          </div>


          <div className="government-scheme-details-eligibility-grid">

            {/* FARMER TYPES */}

            {farmerTypes.length > 0 && (

              <div className="government-scheme-details-info-card">

                <div className="government-scheme-details-info-title">
                  👨‍🌾
                  <span>
                    {t.farmerTypes}
                  </span>
                </div>

                <div className="government-scheme-details-tags">

                  {farmerTypes.map(
                    (farmerType) => (
                      <span
                        key={farmerType}
                      >
                        {getFarmerTypeLabel(
                          farmerType
                        )}
                      </span>
                    )
                  )}

                </div>

              </div>

            )}


            {/* SOCIAL CATEGORY */}

            {socialCategories.length > 0 && (

              <div className="government-scheme-details-info-card">

                <div className="government-scheme-details-info-title">
                  👥
                  <span>
                    {t.socialCategories}
                  </span>
                </div>

                <div className="government-scheme-details-tags">

                  {socialCategories.map(
                    (category) => (
                      <span
                        key={category}
                      >
                        {getSocialCategoryLabel(
                          category
                        )}
                      </span>
                    )
                  )}

                </div>

              </div>

            )}


            {/* LAND HOLDING */}

            {hasLandHolding && (

              <div className="government-scheme-details-info-card">

                <div className="government-scheme-details-info-title">
                  🌾
                  <span>
                    {t.landHolding}
                  </span>
                </div>

                <div className="government-scheme-details-land">

                  {eligibility.landHolding
                    .min !==
                    undefined && (

                    <span>
                      {t.min}:{" "}
                      {
                        eligibility
                          .landHolding
                          .min
                      }{" "}
                      {
                        eligibility
                          .landHolding
                          .unit ===
                        "hectare"
                          ? t.hectares
                          : t.acres
                      }
                    </span>

                  )}

                  {eligibility.landHolding
                    .max !==
                    undefined && (

                    <span>
                      {t.max}:{" "}
                      {
                        eligibility
                          .landHolding
                          .max
                      }{" "}
                      {
                        eligibility
                          .landHolding
                          .unit ===
                        "hectare"
                          ? t.hectares
                          : t.acres
                      }
                    </span>

                  )}

                </div>

              </div>

            )}


            {/* CROPS */}

            <div className="government-scheme-details-info-card">

              <div className="government-scheme-details-info-title">
                🌱
                <span>
                  {t.crops}
                </span>
              </div>

              <div className="government-scheme-details-tags">

                {crops.length > 0 ? (

                  crops.map(
                    (crop) => (
                      <span
                        key={crop}
                      >
                        {getCropLabel(
                          crop
                        )}
                      </span>
                    )
                  )

                ) : (

                  <span>
                    {t.allCrops}
                  </span>

                )}

              </div>

            </div>


            {/* STATES */}

            <div className="government-scheme-details-info-card">

              <div className="government-scheme-details-info-title">
                📍
                <span>
                  {t.states}
                </span>
              </div>

              <div className="government-scheme-details-tags">

                {states.length > 0 ? (

                  states.map(
                    (state) => (
                      <span
                        key={state}
                      >
                        {state}
                      </span>
                    )
                  )

                ) : (

                  <span>
                    {t.allIndia}
                  </span>

                )}

              </div>

            </div>


            {/* SEASONS */}

            {seasons.length > 0 && (

              <div className="government-scheme-details-info-card">

                <div className="government-scheme-details-info-title">
                  🗓️
                  <span>
                    {t.seasons}
                  </span>
                </div>

                <div className="government-scheme-details-tags">

                  {seasons.map(
                    (season) => (
                      <span
                        key={season}
                      >
                        {season}
                      </span>
                    )
                  )}

                </div>

              </div>

            )}

          </div>


          {/* CONDITIONS */}

          {conditions.length > 0 && (

            <div className="government-scheme-details-conditions">

              <div className="government-scheme-details-info-title">
                ⚠️
                <span>
                  {t.conditions}
                </span>
              </div>

              <ul>

                {conditions.map(
                  (condition, index) => (
                    <li
                      key={`condition-${index}`}
                    >
                      {typeof condition ===
                      "string"
                        ? condition
                        : JSON.stringify(
                            condition
                          )}
                    </li>
                  )
                )}

              </ul>

            </div>

          )}

        </section>


        {/* =============================================
            DEPENDENCIES
        ============================================= */}

        {requiredSchemes.length > 0 && (

          <section className="government-scheme-details-section">

            <div className="government-scheme-details-section-heading">

              <span
                className="government-scheme-details-section-icon"
                aria-hidden="true"
              >
                🔗
              </span>

              <h2>
                {t.requiredSchemes}
              </h2>

            </div>

            <div className="government-scheme-details-dependencies">

              {requiredSchemes.map(
                (requiredScheme) => (
                  <span
                    key={requiredScheme}
                  >
                    {requiredScheme}
                  </span>
                )
              )}

            </div>

          </section>

        )}


        {/* =============================================
            DOCUMENTS
        ============================================= */}

        {documents.length > 0 && (

          <section className="government-scheme-details-section">

            <div className="government-scheme-details-section-heading">

              <span
                className="government-scheme-details-section-icon"
                aria-hidden="true"
              >
                📄
              </span>

              <h2>
                {t.documents}
              </h2>

            </div>


            <div className="government-scheme-details-documents">

              {documents.map(
                (document, index) => (
                  <div
                    key={`document-${index}`}
                    className="government-scheme-details-document"
                  >
                    <span
                      aria-hidden="true"
                    >
                      ✓
                    </span>

                    <span>
                      {typeof document ===
                      "string"
                        ? document
                        : document?.name ||
                          document?.description ||
                          JSON.stringify(
                            document
                          )}
                    </span>

                  </div>
                )
              )}

            </div>

          </section>

        )}


        {/* =============================================
            APPLICATION
        ============================================= */}

        <section className="government-scheme-details-section">

          <div className="government-scheme-details-section-heading">

            <span
              className="government-scheme-details-section-icon"
              aria-hidden="true"
            >
              📝
            </span>

            <h2>
              {t.application}
            </h2>

          </div>


          {scheme.application?.method && (
            <p className="government-scheme-details-description">
              {scheme.application.method}
            </p>
          )}


          {scheme.application?.steps &&
            Array.isArray(
              scheme.application.steps
            ) && (

            <ol className="government-scheme-details-steps">

              {scheme.application.steps.map(
                (step, index) => (
                  <li
                    key={`step-${index}`}
                  >
                    <span>
                      {index + 1}
                    </span>

                    <p>
                      {typeof step ===
                      "string"
                        ? step
                        : step?.description ||
                          step?.name ||
                          JSON.stringify(
                            step
                          )}
                    </p>

                  </li>
                )
              )}

            </ol>

          )}


          {!scheme.application?.method &&
            (!scheme.application?.steps ||
              !Array.isArray(
                scheme.application.steps
              )) && (

            <p className="government-scheme-details-description">
              {t.noInformation}
            </p>

          )}


          <div className="government-scheme-details-actions">

            {applicationUrl && (

              <a
                href={applicationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="government-scheme-details-primary-button"
              >
                {t.applyNow}

                <span aria-hidden="true">
                  ↗
                </span>
              </a>

            )}


            {officialUrl &&
              officialUrl !==
                applicationUrl && (

              <a
                href={officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="government-scheme-details-secondary-button"
              >
                {t.visitWebsite}

                <span aria-hidden="true">
                  ↗
                </span>
              </a>

            )}

          </div>

        </section>


        {/* =============================================
            SOURCE / VERIFICATION
        ============================================= */}

        <footer className="government-scheme-details-footer">

          <div className="government-scheme-details-footer-item">

            <span>
              {t.source}
            </span>

            <strong>
              {scheme.source?.name ||
                scheme.source?.title ||
                scheme.source?.department ||
                t.noInformation}
            </strong>

          </div>


          <div className="government-scheme-details-footer-item">

            <span>
              {t.verified}
            </span>

            <strong>
              {scheme.lastVerified
                ? formatDate(
                    scheme.lastVerified
                  )
                : t.noInformation}
            </strong>

          </div>


          <div className="government-scheme-details-footer-status">

            <span
              aria-hidden="true"
            >
              {scheme.isActive !==
              false
                ? "✓"
                : "!"}
            </span>

            {scheme.isActive !==
            false
              ? t.active
              : t.inactive}

          </div>

        </footer>

      </div>

    </main>
  );
}


export default GovernmentSchemeDetails;