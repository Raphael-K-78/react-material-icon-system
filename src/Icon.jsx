import "./icons.css";

export function Icon({
    name,
    styleType = "outlined",
    size = "inherit",
    color = "inherit",
    className = ""
}) {
    if (!name) return null;

    const allowed = ["filled", "outlined", "round", "sharp", "two-tone"];

    const safeType = (styleType || "outlined").toLowerCase();
    const type = allowed.includes(safeType) ? safeType : "outlined";

    if (process.env.NODE_ENV === "development" && !allowed.includes(safeType)) {
        console.warn(`[Icon] Unknown styleType: ${styleType}`);
    }

    const classes = [
        type === "filled" && "material-icons",
        type === "outlined" && "material-icons-outlined",
        type === "round" && "material-icons-round",
        type === "sharp" && "material-icons-sharp",
        type === "two-tone" && "material-icons-two-tone",
        className
    ]
    .filter(Boolean)
    .join(" ");

    return (
        <span
            className={classes}
            style={{ fontSize: size, color }}
        >
            {name}
        </span>
    );
}