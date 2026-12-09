
import { createContext, useState, useEffect } from "react";
import { getme } from "../auth/services/auth.api.js";

export const authContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const getandset_User = async () => {

            try {
                const data = await getme();
                setUser(data.user);

            } catch (error) {
                console.log("Authentication failed:", error);
                setUser(null);

            } finally {
                setLoading(false);
            }
        };

        getandset_User();

    }, []);

    return (
        <authContext.Provider
            value={{
                user,
                setUser,
                loading,
                setLoading,
            }}
        >
            {children}
        </authContext.Provider>
    );
};
