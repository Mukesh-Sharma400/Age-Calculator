"use client";

import { useRef, useState } from "react";
import styled from "styled-components";
import { calculateAge, getToday, parseBirthDate } from "@/lib/age.mjs";
import ResultPanel from "./result-panel";

const FIELDS = [
  { name: "day", label: "Day", placeholder: "DD", maxLength: 2, autoComplete: "bday-day" },
  { name: "month", label: "Month", placeholder: "MM", maxLength: 2, autoComplete: "bday-month" },
  { name: "year", label: "Year", placeholder: "YYYY", maxLength: 4, autoComplete: "bday-year" },
];

export default function Home() {
  const [values, setValues] = useState({ day: "", month: "", year: "" });
  const [errors, setErrors] = useState({});
  const [age, setAge] = useState(null);
  const inputs = useRef({});
  const panel = useRef(null);

  const handleChange = ({ target: { name, value } }) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setAge(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const today = getToday();
    const result = parseBirthDate(values, today);

    setErrors(result.errors);
    setAge(result.date ? calculateAge(result.date, today) : null);

    const firstInvalid = FIELDS.find(({ name }) => result.errors[name]);
    if (firstInvalid) inputs.current[firstInvalid.name].focus();
    else panel.current.scrollIntoView({ block: "nearest" });
  };

  return (
    <Page>
      <Main>
        <Form onSubmit={handleSubmit} noValidate>
          <Title>Age Calculator</Title>
          <Intro>Your exact age today, down to the day.</Intro>
          <Fields role="group" aria-label="Date of birth">
            {FIELDS.map(({ name, label, ...inputProps }) => (
              <div key={name}>
                <Label htmlFor={name} $error={errors[name]}>
                  {label}
                </Label>
                <Input
                  {...inputProps}
                  id={name}
                  name={name}
                  ref={(el) => {
                    inputs.current[name] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  value={values[name]}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors[name])}
                  aria-describedby={`${name}-error`}
                  $error={errors[name]}
                />
                <ErrorMessage id={`${name}-error`}>{errors[name]}</ErrorMessage>
              </div>
            ))}
          </Fields>
          <CalculateButton type="submit">Calculate age</CalculateButton>
        </Form>
        <ResultPanel age={age} ref={panel} />
      </Main>
      <Footer>
        Made by <a href="https://mukesh-sharma.vercel.app/">Mukesh Sharma</a>
      </Footer>
    </Page>
  );
}

const Page = styled.div`
  min-height: 100dvh;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
`;

const Main = styled.main`
  width: 100%;
  max-width: 980px;
  padding: 0.75rem;
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
  border-radius: 32px 32px 112px 32px;
  background: var(--card);
  @media (max-width: 800px) {
    max-width: 560px;
    grid-template-columns: minmax(0, 1fr);
  }
  @media (max-width: 480px) {
    padding: 0.5rem;
    border-radius: 28px 28px 80px 28px;
  }
`;

const Form = styled.form`
  padding: 2.5rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  @media (max-width: 800px) {
    padding: 1.75rem;
  }
  @media (max-width: 480px) {
    padding: 1.25rem 0.75rem 1.5rem;
  }
`;

const Title = styled.h1`
  margin: 0;
  font-size: clamp(2rem, 8vw, 2.75rem);
  font-weight: 800;
  font-stretch: 110%;
  line-height: 1.05;
  letter-spacing: -0.02em;
  text-wrap: balance;
`;

const Intro = styled.p`
  margin: 0.75rem 0 2rem;
  color: var(--muted);
  line-height: 1.5;
  @media (max-width: 480px) {
    margin-bottom: 1.25rem;
  }
`;

const Fields = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1.35fr;
  gap: 0.75rem;
`;

const Label = styled.label`
  font-size: 0.9375rem;
  font-weight: 600;
  color: ${({ $error }) => ($error ? "var(--error)" : "var(--text)")};
`;

const Input = styled.input`
  display: block;
  width: 100%;
  height: 56px;
  margin: 6px 0;
  padding: 0 12px;
  border: 1.5px solid
    ${({ $error }) => ($error ? "var(--error)" : "var(--border)")};
  border-radius: 10px;
  background: transparent;
  color: var(--text);
  font: inherit;
  font-size: 1.375rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  &::placeholder {
    color: var(--muted);
    font-weight: 400;
    opacity: 1;
  }
  &:focus-visible {
    outline: 3px solid var(--accent);
    outline-offset: 1px;
  }
`;

const ErrorMessage = styled.p`
  margin: 0;
  min-height: 2.5em;
  color: var(--error);
  font-size: 0.8125rem;
  line-height: 1.25;
`;

const CalculateButton = styled.button`
  height: 56px;
  margin-top: 0.5rem;
  border: 0;
  border-radius: 10px 10px 28px 10px;
  background: var(--accent);
  color: var(--on-accent);
  font: inherit;
  font-size: 1.0625rem;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.15s;
  &:hover {
    background: var(--accent-hover);
  }
  &:focus-visible {
    outline: 3px solid var(--accent);
    outline-offset: 3px;
  }
`;

const Footer = styled.footer`
  color: var(--muted);
  font-size: 0.875rem;
  a {
    color: var(--text);
  }
`;
