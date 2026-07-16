import { useEffect, useMemo, useState } from "react";
import { profile } from "../services/authService";
import { AuthContext } from "./AuthContextValue";

export function AuthProvider({ children }) {
    const [user, setUserState] = useState(() => {
        const storedUser = localStorage.getItem("user");

        if (!storedUser) {
            return null;
        }

        try {
            return JSON.parse(storedUser);
        } catch {
            localStorage.removeItem("user");
            return null;
        }
    });
    const [loading, setLoading] = useState(true);

    const setUser = (nextUser) => {
        setUserState(nextUser);

        if (nextUser) {
            localStorage.setItem("user", JSON.stringify(nextUser));
        } else {
            localStorage.removeItem("user");
        }
    };

    useEffect(() => {
        let active = true;

        const checkUser = async () => {
            const token = localStorage.getItem("token");

            if (!token) {
                if (active) {
                    setLoading(false);
                }
                return;
            }

            try {
                const response = await profile();

                if (active) {
                    setUser(response.data.user);
                }
            } catch {
                localStorage.removeItem("token");
                localStorage.removeItem("user");

                if (active) {
                    setUserState(null);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        checkUser();

        return () => {
            active = false;
        };
    }, []);

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUserState(null);
    };

    const value = useMemo(
        () => ({
            user,
            loading,
            isAuthenticated: Boolean(user),
            setUser,
            logout
        }),
        [user, loading]
    );

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}
