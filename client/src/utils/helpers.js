import { DEFAULT_COURSE_THUMBNAIL, ROLE_DASHBOARD_PATHS } from "./constants";

export const getId = (value) => {
    if (!value) {
        return "";
    }

    if (typeof value === "string") {
        return value;
    }

    return value._id || value.id || "";
};

export const getDashboardPath = (role) =>
    ROLE_DASHBOARD_PATHS[role] || "/";

export const getCourseImage = (course) =>
    course?.thumbnail?.trim() || DEFAULT_COURSE_THUMBNAIL;

export const extractErrorMessage = (error, fallback = "Something went wrong.") =>
    error.response?.data?.message || error.message || fallback;

export const formatDate = (value) => {
    if (!value) {
        return "Not available";
    }

    return new Intl.DateTimeFormat("en", {
        month: "short",
        day: "numeric",
        year: "numeric"
    }).format(new Date(value));
};

export const formatDuration = (minutes) => {
    const value = Number(minutes || 0);

    if (value <= 0) {
        return "Self paced";
    }

    if (value < 60) {
        return `${value} min`;
    }

    const hours = Math.floor(value / 60);
    const remainingMinutes = value % 60;

    return remainingMinutes
        ? `${hours} hr ${remainingMinutes} min`
        : `${hours} hr`;
};

export const isExternalVideo = (url = "") =>
    url.includes("youtube.com") ||
    url.includes("youtu.be") ||
    url.includes("vimeo.com");
