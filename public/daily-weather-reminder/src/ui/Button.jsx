import styled from "styled-components";

const Button = styled.button`
  border-radius: var(--border-radius-sm);
  color: var(--color-gray-100);
  background: var(--color-blue-600);
  border: none;
  padding: 0.5rem 1rem;
  font-size: 1rem;
  height: 3rem;
  width: 100%;

  &:disabled {
    background: var(--color-gray-200);
    color: var(--color-gray-700);
  }

  &:hover {
    background: var(--color-black);
  }

  &:focus,
  &:active {
    background: var(--color-green);
  }
`;

export default Button;
