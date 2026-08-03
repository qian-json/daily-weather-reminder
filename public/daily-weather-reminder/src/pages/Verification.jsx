import {useEffect, useState} from "react";
import {useSearchParams} from "react-router-dom";
import {verifyUser} from "../utils/requests";
import {csrfToken} from "../App";

export default function Verification() {
  const [searchParams] = useSearchParams();
  const [isCodeValid, setIsCodeValid] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log(searchParams.get("email"), searchParams.get("code"));

    verifyUser(searchParams.get("email"), searchParams.get("code"), csrfToken)
      .then(res => {
        setIsCodeValid(res);
        setLoading(false);
      })
      .catch(err => {
        console.log(err);
        setLoading(false);
      });
  }, [searchParams]);

  return (
    <>
      {loading
        ? "Loading..."
        : isCodeValid
        ? `Your email, ${searchParams.get(
            "email"
          )}, has been verified. You may close this page.`
        : "Invalid email or verification code. There is a typo in the URL, or your email is already verified. If you believe this to be an error, you can get a new verification link from the main page."}
    </>
  );
}
