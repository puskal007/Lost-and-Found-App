export function isSaitEmail(email = "") {
  return email.endsWith("@sait.ca") || email.endsWith("@student.sait.ca");
}
