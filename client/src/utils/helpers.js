export const formatDate = (date) => {
    return date ? new Date(date).toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric"
    }) : "-";
}