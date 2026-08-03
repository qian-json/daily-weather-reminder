export async function verifyUser(email, verificationCode, csrfToken) {
  try {
    const response = await fetch(
      "https://daily-weather-reminder.fly.dev/check-verification-code",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-TOKEN": csrfToken,
        },
        body: JSON.stringify({email, verificationCode}),
      }
    );

    // Assuming the response is a boolean value
    if (!response.ok) {
      throw new Error("Network response was not ok.");
    }

    const result = await response.text(); // Getting the response as text
    console.log(result);
    const booleanResult = result == 1; // Converting to boolean

    console.log("Result from checking verification code: " + booleanResult);
    return booleanResult;
  } catch (err) {
    console.error(err);
    return false; // Return false or handle error appropriately
  }
}

export async function assignVerificationCode(email, csrfToken) {
  try {
    const response = await fetch(
      "https://daily-weather-reminder.fly.dev/assign-verification-code",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-TOKEN": csrfToken,
        },
        body: JSON.stringify({email}),
      }
    );

    const data = await response.json();
    return data;
  } catch (err) {
    console.error(err);
    return false; // Return false or handle error appropriately
  }
}
