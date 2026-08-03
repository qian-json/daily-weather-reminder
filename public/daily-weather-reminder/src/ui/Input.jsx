import styled from "styled-components";

const InputContainer = styled.div`
  position: relative;
  width: 100%;
`;

const StyledInput = styled.input`
  display: flex;
  align-self: stretch;
  padding: 0 0.75rem;
  font-size: 0.875rem;
  width: 100%;
  height: 3rem;

  border-radius: var(--border-radius-sm);
  border: 1px solid ${props => props.color}; //  && "var(--color-gray-200)"

  &:hover,
  &:focus {
    border-color: var(--color-blue-600);
  }

  &:focus {
    outline: 2px solid var(--color-blue-600);
    outline-offset: -1px;
  }

  &::placeholder {
    overflow: hidden;
    color: var(--color-gray-500);
    text-overflow: ellipsis;
    white-space: nowrap;
    font-weight: 400;
  }
`;

const InputLabel = styled.label`
  position: absolute;
  left: 0.625rem;
  bottom: 72%;
  padding-top: 0;
  padding: 0.2rem;
  font-size: 0.75rem;
  background-color: white;
  color: ${props => props.color};

  ${StyledInput}:hover + &, ${StyledInput}:focus + & {
    color: var(--color-blue-600);
  }

  ${StyledInput}:focus + & {
    font-weight: 600;
  }
`;

const HelperText = styled.p`
  margin: 0;
  padding: 0.25rem 0rem 0.25rem 0.75rem;
  font-size: 0.75rem;
  color: ${props => props.color};
`;

function Input({label, helperText = null, ...props}) {
  return (
    <div>
      <InputContainer>
        <StyledInput
          id={label}
          color={helperText?.color || "var(--color-gray-500)"}
          autoComplete="off"
          {...props}
        />
        <InputLabel
          htmlFor={label}
          color={helperText?.color || "var(--color-gray-500)"}
        >
          {label}
        </InputLabel>
      </InputContainer>
      {helperText && (
        <HelperText color={helperText.color}>{helperText.message}</HelperText>
      )}
    </div>
  );
}

export default Input;
