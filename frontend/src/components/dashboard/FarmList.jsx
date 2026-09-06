import "./FarmList.css";
import FarmCard from "./FarmCard";

const FarmList = ({
  farms,
  farmCrops,
  selectedFarm,
  setSelectedFarm,
  language,
  t,
}) => {
  if (!farms?.length) {
    return (
      <div className="farm-list">
        <p className="no-farm">
          {language === "hi"
            ? "अभी कोई खेत दर्ज नहीं है।"
            : "No farms have been added yet."}
        </p>
      </div>
    );
  }

  return (
    <div className="farm-list">
      {farms.map((farm) => (
        <FarmCard
          key={farm._id}
          farm={farm}
          crops={farmCrops?.[farm._id] || []}
          selectedFarm={selectedFarm}
          setSelectedFarm={setSelectedFarm}
          language={language}
          t={t}
        />
      ))}
    </div>
  );
};

export default FarmList;