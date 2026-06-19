import "./icons.css";

export function Icon({
    name,
    styleType = "outlined",
    size = "inherit",
    color = "inherit",
    className = ""
}) {
    const classes = [
        "material-icons",
        styleType.toLowerCase() === "outlined" && "material-icons-outlined",
        styleType === "round" && "material-icons-round",
        styleType === "sharp" && "material-icons-sharp",
        styleType === "two-tone" && "material-icons-two-tone",
        className
    ].filter(Boolean).join(" ");
    return(
        <span className={classes} style={{fontSize:size, color}}>{name}</span>
    )
}