import { isExternalVideo } from "../../utils/helpers";

function getEmbedUrl(url = "") {
    if (url.includes("youtube.com/watch?v=")) {
        return url.replace("watch?v=", "embed/");
    }

    if (url.includes("youtu.be/")) {
        return `https://www.youtube.com/embed/${url.split("youtu.be/")[1]}`;
    }

    if (url.includes("vimeo.com/")) {
        return `https://player.vimeo.com/video/${url.split("vimeo.com/")[1]}`;
    }

    return url;
}

function VideoPlayer({ url, title }) {
    if (!url) {
        return (
            <div className="flex aspect-video items-center justify-center rounded-lg bg-slate-900 text-white">
                Video unavailable
            </div>
        );
    }

    if (isExternalVideo(url)) {
        return (
            <iframe
                src={getEmbedUrl(url)}
                title={title}
                className="aspect-video w-full rounded-lg bg-slate-900"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
            />
        );
    }

    return (
        <video
            src={url}
            title={title}
            controls
            className="aspect-video w-full rounded-lg bg-slate-900"
        />
    );
}

export default VideoPlayer;
