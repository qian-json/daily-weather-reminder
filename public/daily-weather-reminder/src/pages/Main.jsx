import {useState} from "react";

import Button from "../ui/Button";
import Input from "../ui/Input";
import {Heading, Form, Box} from "../styles/GlobalStyles";
import {csrfToken} from "../App";
import styled from "styled-components";
import {Link} from "react-router-dom";
import {checkEmail} from "../utils/helpers";
import toast from "react-hot-toast";

const RequestMagicLink = styled(Link)`
  display: block;
  text-align: center;
  margin-top: 1rem;
  width: 100%;
`;

export default function Main() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [desiredTemp, setDesiredTemp] = useState("");
  const [formError, setFormError] = useState({});

  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(null);

  function handleTempChange(e) {
    const validInput = !isNaN(Number(e.target.value));
    setDesiredTemp(validInput ? e.target.value : desiredTemp);
  }

  function getCurrentLocation() {
    console.log("1. Start fetching location");
    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject);
    });
  }

  async function fetchWeatherData() {
    let position;

    if (!navigator.geolocation) {
      alert(
        "Please allow us access to your location. We need this to send you an accurate forecast."
      );
      return;
    }

    try {
      pos = await getCurrentLocation();
      position = {lat: pos.coords.latitude, lng: pos.coords.longitude};
    } catch {
      alert("Error while fetching geolocation: " + error.message);
      return;
    }

    console.log("2. Get weather based on location");
    const response = await fetch(
      "https://daily-weather-reminder.fly.dev/get-weather",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-TOKEN": csrfToken,
        },
        body: JSON.stringify({
          position,
        }),
      }
    ).catch(err => {
      alert(
        "Something went wrong while fetching weather data. Try refreshing the page and trying again. If the problem persists, please contact support@example.com"
      );
      console.error("Error when fetching weather: " + err);
    });

    const data = await response.json();
    console.log(data);
    console.log(data[0].original);
    if (data[1])
      return console.log("Error while fetching weather data: " + data[1]);

    return [data[0].original, position];
  }

  async function addContact(userInfo) {
    const response = await fetch(
      "https://daily-weather-reminder.fly.dev/add-contact",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-TOKEN": csrfToken,
        },
        body: JSON.stringify({userInfo}),
      }
    );

    const data = await response.json();
    setResponse(data);
    console.log(data);

    const errorList = [
      ["email", "The email has already been taken."],
      ["email", "Email already on list."],
    ];
    const errs = {};
    errorList.forEach(error => {
      if ((data?.error || []).includes(error[1])) errs[error[0]] = error[1];
      if ((data?.message || []).includes(error[1])) errs[error[0]] = error[1];
    });
    setFormError({...formError, ...errs});
  }

  function handleSubmit(e) {
    e.preventDefault();

    let formErrors = {};
    if (!checkEmail(email))
      formErrors.email = "Please enter a valid email address.";
    if (desiredTemp > 134)
      formErrors.desiredTemp = "Please enter a valid temperature.";

    setFormError(formErrors);

    if (!Object.keys(formErrors).length) {
      setLoading(true);

      const loadingToast = toast.loading(
        "Hang on, we're getting the weather forecast for your current location..."
      );
      fetchWeatherData()
        .then(([forecastData, position]) => {
          toast.loading(
            "We're adding you to our mailing list. Hang in there, this shouldn't take long!",
            {id: loadingToast}
          );
          const contactData = {
            name,
            email,
            forecastData,
            position,
            desiredTemp,
          };
          console.log(contactData);
          addContact(contactData)
            .then(res => {
              // console.log(res); // this just logs the success state and id
              setLoading(false);
              toast.success(
                "You've been signed up successfully! Please verify emails to start receiving weather forecasts daily.",
                {id: loadingToast}
              );
            })
            .catch(err => {
              console.log(err);
              toast.error("It looks like we've encountered an error: " + err, {
                id: loadingToast,
              });
              setLoading(false);
            });
        })
        .catch(err => {
          console.log(err);
          toast.error("It looks like we've encountered an error: " + err, {
            id: loadingToast,
          });
          setLoading(false);
        });
    }
  }

  return (
    <Box>
      {response?.success ? (
        <p>
          Thanks for subscribing, {name}! An email has been sent to your inbox.
        </p>
      ) : (
        <>
          <Form onSubmit={handleSubmit}>
            <Heading>Sign up for our daily forecast emails now!</Heading>
            <Input
              value={name}
              placeholder="John"
              onChange={e => setName(e.target.value)}
              label="Your first name"
              type="text"
              required
            />
            <Input
              value={email}
              placeholder="john.doe@gmail.com"
              onChange={e => setEmail(e.target.value)}
              label="Your email"
              helperText={
                formError.email && {
                  message: formError.email,
                  color: "var(--color-red)",
                }
              }
              type="email"
              required
            />
            <Input
              value={desiredTemp}
              placeholder="72"
              onChange={handleTempChange}
              label="Your desired temperature (in Fahrenheit)"
              helperText={
                formError.desiredTemp && {
                  message: formError.desiredTemp,
                  color: "var(--color-red)",
                }
              }
              maxLength="3"
              type="text"
              required
            />
            <Button disabled={loading}>
              {loading ? "Loading..." : "Send reminder now"}
            </Button>
          </Form>
          <RequestMagicLink to="/new-verification-code">
            Request a new magic link
          </RequestMagicLink>
        </>
      )}
    </Box>
  );
}
