import styled, {createGlobalStyle} from "styled-components";

const GlobalStyles = createGlobalStyle`

:root {
  --color-blue-600: #00A5EB;
  --color-red: #EF4A41;

    --color-green: #00682A;

  /* Gray */
  --color-gray-0: #fff;
  --color-gray-50: #f9fafb;
  --color-gray-100: #FAFBFC; // changed
  --color-gray-200: #eaeaea; // changed
  --color-gray-300: #d1d5db;
  --color-gray-400: #9ca3af;
  --color-gray-500: #B0B8BE; // changed
  --color-gray-600: #4b5563;
  --color-gray-700: #374151;
  --color-gray-800: #1f2937;
  --color-gray-900: #111827;
  --color-black: #000;

  --color-blue-100: #e0f2fe;
  --color-blue-700: #0E7FBE;
  --color-blue-800: #055B8A;
  --color-green-100: #dcfce7;
  --color-green-700: #15803d;
  --color-yellow-100: #fef9c3;
  --color-yellow-700: #a16207;
  --color-silver-100: #e5e7eb;
  --color-silver-700: #374151;
  --color-indigo-100: #e0e7ff;
  --color-indigo-700: #4338ca;

  --color-red-100: #fee2e2;
  --color-red-700: #b91c1c;
  --color-red-800: #991b1b;

  --backdrop-color: rgba(255, 255, 255, 0.1);

  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.04);
  --shadow-md: 0px 0.6rem 2.4rem rgba(0, 0, 0, 0.06);
  --shadow-lg: 0 2.4rem 3.2rem rgba(0, 0, 0, 0.12);

  --border-radius-tiny: 0.3rem;
  --border-radius-sm: 0.5rem;
  --border-radius-md: 0.9rem;
  --border-radius-lg: 1.5rem;
}

*,
*::before,
*::after {
  box-sizing: border-box;
  padding: 0;
  margin: 0;
}

html {
    font-size: 16px;
}

body {
  font-family: "Roboto", sans-serif;
  background-color: var(--color-gray-100);
  color: var(--color-gray-700);

  min-height: 100vh;
  line-height: 1.5;
  font-size: 0.875rem;
}

input,
button,
textarea,
select {
  font: inherit;
  color: inherit;

  transition: color 0.2s, background-color 0.2s;
}

button {
  cursor: pointer;
}

*:disabled {
  cursor: not-allowed;
}

select:disabled,
input:disabled {
  background-color: var(--color-gray-200);
  color: var(--color-gray-500);
}

input:focus,
button:focus,
textarea:focus,
select:focus {
  outline: 2px solid var(--color-blue-600);
  outline-offset: -1px;
}

a {
  color: var(--color-blue-600);
  cursor: pointer;
  text-decoration: none;
}

a:hover {
  color: var(--color-blue-700);
  text-decoration: underline;
}

a:active {
  color: var(--color-blue-800);
}

ul {
  list-style: none;
}

p,
h1,
h2,
h3,
h4,
h5,
h6 {
  overflow-wrap: break-word;
  hyphens: auto;
}

img {
  max-width: 100%;

  /* For dark mode */
  filter: grayscale(var(--image-grayscale)) opacity(var(--image-opacity));
}

/*
FOR DARK MODE

--color-gray-0: #18212f;
--color-gray-50: #111827;
--color-gray-100: #1f2937;
--color-gray-200: #374151;
--color-gray-300: #4b5563;
--color-gray-400: #6b7280;
--color-gray-500: #9ca3af;
--color-gray-600: #d1d5db;
--color-gray-700: #e5e7eb;
--color-gray-800: #f3f4f6;
--color-gray-900: #f9fafb;

--color-blue-100: #075985;
--color-blue-700: #e0f2fe;
--color-green-100: #166534;
--color-green-700: #dcfce7;
--color-yellow-100: #854d0e;
--color-yellow-700: #fef9c3;
--color-silver-100: #374151;
--color-silver-700: #f3f4f6;
--color-indigo-100: #3730a3;
--color-indigo-700: #e0e7ff;

--color-red-100: #fee2e2;
--color-red-700: #b91c1c;
--color-red-800: #991b1b;

--backdrop-color: rgba(0, 0, 0, 0.3);

--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.4);
--shadow-md: 0px 0.6rem 2.4rem rgba(0, 0, 0, 0.3);
--shadow-lg: 0 2.4rem 3.2rem rgba(0, 0, 0, 0.4);

--image-grayscale: 10%;
--image-opacity: 90%;
*/
`;

const Heading = styled.h1`
  font-size: 1rem;
  text-align: center;
`;

const StyledApp = styled.div`
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
`;

const Container = styled.div`
  width: 30rem;
  height: 100%;
  padding: 1.5rem;
  margin: 0 auto;
`;

const Box = styled.div`
  padding: 2.4rem;
  border-radius: var(--border-radius-lg);
  box-shadow: 0px 10px 40px 0px rgba(0, 0, 0, 0.05);
  height: ${props => (props.size === "40%" ? "40%" : "fit-content")};
  background-color: var(--color-gray-0);
`;

const Form = styled.form`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  ${props =>
    props?.spacing === "small" ? "justify-content: space-between;" : ""}
  gap: ${props => (props?.spacing === "small" ? "0.6rem" : "1.5rem")};
`;

export default GlobalStyles;
export {Heading, StyledApp, Container, Box, Form};
