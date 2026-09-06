const FARMER_KEY =
    "offline_farmer_assistant_farmer";


export const saveFarmerSession = (farmer) => {

    if (!farmer) {
        return;
    }


    const farmerData = {

        id: farmer._id,

        name: farmer.name,

        phone: farmer.phone,

        language: farmer.language

    };


    localStorage.setItem(
        FARMER_KEY,
        JSON.stringify(farmerData)
    );
};


export const getFarmerSession = () => {

    const savedFarmer =
        localStorage.getItem(FARMER_KEY);


    if (!savedFarmer) {
        return null;
    }


    try {

        return JSON.parse(savedFarmer);

    } catch (error) {

        console.error(
            "Farmer session read error:",
            error
        );

        return null;

    }
};


export const clearFarmerSession = () => {

    localStorage.removeItem(
        FARMER_KEY
    );

};