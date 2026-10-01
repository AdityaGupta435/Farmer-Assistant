const mongoose = require("mongoose");

const Crop = require("../models/Crop");

const cereals = require("../data/crops/cereals");
const pulses = require("../data/crops/pulses");
const oilseeds = require("../data/crops/oilseeds");
const vegetables = require("../data/crops/vegetables");
const fruits = require("../data/crops/fruits");
const spices = require("../data/crops/spices");
const cashCrops = require("../data/crops/cashCrops");
const otherCrops = require("../data/crops/otherCrops");


// =====================================================
// ALL CROP KNOWLEDGE DATA
// =====================================================

const cropKnowledgeData = [
  ...cereals,
  ...pulses,
  ...oilseeds,
  ...vegetables,
  ...fruits,
  ...spices,
  ...cashCrops,
  ...otherCrops,
];


// =====================================================
// SEED FUNCTION
// =====================================================

const seedCropKnowledge = async () => {
  try {
    console.log(
      `Preparing ${cropKnowledgeData.length} crop records...`
    );

    let inserted = 0;
    let updated = 0;


    for (const cropData of cropKnowledgeData) {
      if (!cropData.name) {
        console.warn(
          "Skipping crop without name."
        );

        continue;
      }


      const existingCrop =
        await Crop.findOne({
          name: {
            $regex: `^${cropData.name}$`,
            $options: "i",
          },
        });


      // ---------------------------------------------
      // Existing crop → update knowledge
      // ---------------------------------------------

      if (existingCrop) {
        await Crop.updateOne(
          {
            _id: existingCrop._id,
          },
          {
            $set: cropData,
          }
        );

        updated++;

        console.log(
          `Updated: ${cropData.name}`
        );

        continue;
      }


      // ---------------------------------------------
      // New crop → insert
      // ---------------------------------------------

      await Crop.create(cropData);

      inserted++;

      console.log(
        `Inserted: ${cropData.name}`
      );
    }


    console.log("");
    console.log(
      "========================================"
    );
    console.log(
      "Crop Knowledge Seed Completed"
    );
    console.log(
      "========================================"
    );

    console.log(
      `Total dataset: ${cropKnowledgeData.length}`
    );

    console.log(
      `Inserted: ${inserted}`
    );

    console.log(
      `Updated: ${updated}`
    );

    console.log(
      "========================================"
    );

  } catch (error) {
    console.error(
      "Crop knowledge seed failed:",
      error
    );

    throw error;
  }
};


module.exports = seedCropKnowledge;