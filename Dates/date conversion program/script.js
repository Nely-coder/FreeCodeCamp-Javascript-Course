const currentDate = new Date();
const currentDateFormat = `Current Date and Time: ${currentDate}`;

console.log(currentDateFormat);

function formatDateMMDDYYYY(dateObj) {
  const newFormat = dateObj.toLocaleDateString();

  return `Formatted Date (MM/DD/YYYY): ${newFormat}`;
}

function formatDateLong(dateObj) {
  const options = {
    month: "long",
    day: "numeric",
    year: "numeric",
  };
  const newFormat = dateObj.toLocaleDateString("en-US", options);

  return `Formatted Date (Month Day, Year): ${newFormat}`;
}

console.log(formatDateLong(currentDate));
console.log(formatDateMMDDYYYY(currentDate));
