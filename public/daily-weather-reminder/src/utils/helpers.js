export function convertTemperature(value, formula = "C-F") {
  if (formula === "C-F") return (value * 9) / 5 + 32;
  if (formula === "F-C") return ((value - 32) * 5) / 9;
}

export function checkEmail(email) {
  return email
    .toLowerCase()
    .match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    );
}
