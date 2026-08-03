import {useState} from "react";
import {Box, Form} from "../styles/GlobalStyles";
import Input from "../ui/Input";
import Button from "../ui/Button";
import {assignVerificationCode} from "../utils/requests";
import {csrfToken} from "../App";
import {checkEmail} from "../utils/helpers";
import {toast} from "react-hot-toast";

export default function NewVerification() {
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    let errorsToPush = {};
    if (!checkEmail(email))
      errorsToPush.email = "Please enter a valid email address.";
    setErrors(errorsToPush);

    if (!Object.keys(errorsToPush).length) {
      setLoading(true);
      let loadingToast = toast.loading(
        "Hang on while we make you a new magic link..."
      );

      let response = assignVerificationCode(email, csrfToken)
        .then(res => {
          setLoading(false);
          console.log(res);

          if (res.success) {
            setSuccess(true);
            toast.success(
              `Your magic link should appear in your mailbox soon!`,
              {
                id: loadingToast,
              }
            );
          } else {
            setLoading(false);
            setErrors({email: res.error.message});
            toast.error(
              `Unfortunately, we encountered an error: ${res.error.message}`,
              {
                id: loadingToast,
              }
            );
          }
        })
        .catch(err => {
          console.log(err);
          toast.error(`Unfortunately, we encountered an error: ${err}`, {
            id: loadingToast,
          });
        });
    }
  }

  return (
    <Box size="40%">
      {success ? (
        <p>
          A new magic link has been created and sent to your email! Try checking
          the spam folder if you can't find it.
        </p>
      ) : (
        <Form spacing="small">
          <Input
            value={email}
            placeholder="john.doe@gmail.com"
            onChange={e => setEmail(e.target.value)}
            label="Your email"
            helperText={
              errors.email && {
                message: errors.email,
                color: "var(--color-red)",
              }
            }
            type="email"
            required
          />
          <Button onClick={handleSubmit} disabled={loading}>
            Send me a new magic link
          </Button>
        </Form>
      )}
    </Box>
  );
}
