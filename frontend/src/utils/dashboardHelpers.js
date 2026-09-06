export const getWaterRequirementLabel = (
  value,
  language
) => {
  const labels = {
    hi: {
      very_low: "बहुत कम",
      low: "कम",
      medium: "मध्यम",
      high: "अधिक",
      very_high: "बहुत अधिक",
    },

    en: {
      very_low: "Very Low",
      low: "Low",
      medium: "Medium",
      high: "High",
      very_high: "Very High",
    },
  };

  return (
    labels[language]?.[value] ||
    value ||
    "N/A"
  );
};


export const getMonthLabel = (
  month,
  language
) => {
  const months = {
    hi: {
      1: "जनवरी",
      2: "फरवरी",
      3: "मार्च",
      4: "अप्रैल",
      5: "मई",
      6: "जून",
      7: "जुलाई",
      8: "अगस्त",
      9: "सितंबर",
      10: "अक्टूबर",
      11: "नवंबर",
      12: "दिसंबर",
    },

    en: {
      1: "January",
      2: "February",
      3: "March",
      4: "April",
      5: "May",
      6: "June",
      7: "July",
      8: "August",
      9: "September",
      10: "October",
      11: "November",
      12: "December",
    },
  };

  return (
    months[language]?.[month] ||
    month
  );
};


export const getRecommendationMessage = (
  score,
  language
) => {
  if (score >= 80) {
    return language === "hi"
      ? "यह फसल आपके खेत की परिस्थितियों के लिए बहुत अच्छी तरह अनुकूल है।"
      : "This crop is highly suitable for your farm conditions.";
  }

  if (score >= 60) {
    return language === "hi"
      ? "यह फसल आपके खेत के लिए अच्छी उपयुक्तता दिखाती है।"
      : "This crop shows good suitability for your farm.";
  }

  if (score >= 40) {
    return language === "hi"
      ? "यह फसल मध्यम रूप से उपयुक्त है। खेती से पहले परिस्थितियों की जाँच करें।"
      : "This crop has moderate suitability. Check conditions before cultivation.";
  }

  return language === "hi"
    ? "यह फसल कम उपयुक्त है। अन्य विकल्पों पर भी विचार करें।"
    : "This crop has low suitability. Consider other options as well.";
};


export const getRecommendationReasonLabel = (
  reason,
  language
) => {
  if (language === "hi") {
    switch (reason.type) {
      case "soil":
        return "आपकी मिट्टी इस फसल के लिए उपयुक्त है";

      case "season":
        return "यह फसल इस मौसम के लिए उपयुक्त है";

      case "water":
        return "इस फसल की पानी की आवश्यकता आपकी उपलब्धता से मेल खाती है";

      case "region":
        return "यह फसल आपके क्षेत्र के लिए उपयुक्त है";

      default:
        return reason.message;
    }
  }

  return reason.message;
};