export const formateDate = (date: Date, format = "YYYY-MM-DD") => {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");
    const hh = String(date.getHours()).padStart(2, "0");
    const mi = String(date.getMinutes()).padStart(2, "0");
    const ss = String(date.getSeconds()).padStart(2, "0");

    return format
        .replace("YYYY", `${yyyy}`)
        .replace("MM", mm)
        .replace("DD", dd)
        .replace("HH", hh)
        .replace("mm", mi)
        .replace("ss", ss);
};