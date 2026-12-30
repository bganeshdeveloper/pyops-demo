// Validate all enquiry phone numbers, and budgets whenever required or supplied.
function validateLeadNumbers(d) {
  const issues = [];
  if (typeof d.phone !== "string" || !/^[0-9]{10}$/.test(d.phone)) {
    issues.push({ field: "phone", message: "Enter a phone number with exactly 10 digits, without spaces or symbols." });
  }
  if (d.type === "quote" || d.source === "service" || (d.budget !== "" && d.budget !== undefined)) {
    if (typeof d.budget !== "string" || !/^[1-9][0-9]{0,11}$/.test(d.budget)) {
      issues.push({ field: "budget", message: "Enter a positive whole-number budget in INR (up to 12 digits)." });
    }
  }
  return issues;
}

module.exports = { validateLeadNumbers };
