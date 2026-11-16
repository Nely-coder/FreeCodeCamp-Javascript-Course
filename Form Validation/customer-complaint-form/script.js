const form = document.querySelector("form");

const fullName = document.getElementById("full-name");
const email = document.getElementById("email");
const orderNo = document.getElementById("order-no");
const productCode = document.getElementById("product-code");
const quantity = document.getElementById("quantity");

const complaintsGroup = document.getElementById("complaints-group");
const complaintDescription = document.getElementById("complaint-description");

const solutionsGroup = document.getElementById("solutions-group");
const solutionDescription = document.getElementById("solution-description");

function validateForm() {
  const validation = {
    "full-name": fullName.value.trim() !== "",
    email: email.value.trim() !== "" && email.checkValidity(),
    "order-no": /^2024\d{6}$/.test(orderNo.value),
    "product-code": /^[a-zA-Z]{2}\d{2}-[a-zA-Z]\d{3}-[a-zA-Z]{2}\d$/.test(
      productCode.value,
    ),
    quantity:
      Number.isInteger(Number(quantity.value)) && Number(quantity.value) > 0,
  };

  const checkedComplaints = complaintsGroup.querySelectorAll(
    'input[type="checkbox"]:checked',
  );

  const otherComplaint = [
    ...complaintsGroup.querySelectorAll('input[type="checkbox"]'),
  ].some((input) => input.checked && input.value.toLowerCase() === "other");

  const selectedSolution = solutionsGroup.querySelector(
    'input[type="radio"]:checked',
  );

  const otherSolution = selectedSolution?.value.toLowerCase() === "other";

  validation["complaints-group"] = checkedComplaints.length > 0;

  validation["complaint-description"] =
    !otherComplaint || complaintDescription.value.length >= 20;

  validation["solutions-group"] = selectedSolution !== null;

  validation["solution-description"] =
    !otherSolution || solutionDescription.value.length >= 20;

  return validation;
}

function isValid(validationObject) {
  return Object.values(validationObject).every((value) => value === true);
}

// Change event
form.addEventListener("change", (event) => {
  const field = event.target;

  const isGroup = field.type === "checkbox" || field.type === "radio";

  const fieldId = isGroup ? field.closest("fieldset").id : field.id;

  const validation = validateForm();

  const element = document.getElementById(fieldId);

  element.style.borderColor = validation[fieldId] ? "green" : "red";
});

// Submit event
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const validation = validateForm();

  if (!isValid(validation)) {
    Object.entries(validation).forEach(([key, value]) => {
      if (!value) {
        const element = document.getElementById(key);
        element.style.borderColor = "red";
      }
    });
  }
});
