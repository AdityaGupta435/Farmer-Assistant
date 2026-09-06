const AUTH_KEY = "offline_farmer_auth";


export const saveAuthSession = (authData) => {

    if (!authData) {
        return;
    }

    localStorage.setItem(
        AUTH_KEY,
        JSON.stringify(authData)
    );
};


export const getAuthSession = () => {

    const savedSession =
        localStorage.getItem(AUTH_KEY);

    if (!savedSession) {
        return null;
    }

    try {

        return JSON.parse(savedSession);

    } catch (error) {

        console.error(
            "Auth session error:",
            error
        );

        return null;
    }
};


export const clearAuthSession = () => {

    localStorage.removeItem(
        AUTH_KEY
    );
};