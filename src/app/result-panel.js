import styled from "styled-components";
import { formatDate } from "@/lib/age.mjs";

const FULL_DATE = {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
};

const number = (value) => value.toLocaleString("en");
const unit = (count, name) => (count === 1 ? name : `${name}s`);

function birthdayMessage(age) {
  if (!age) return "Enter a date of birth to see the result.";
  if (age.isBirthday) return `Happy birthday! ${age.years} today.`;

  const date = formatDate(age.nextBirthday, FULL_DATE);
  const days = `${age.daysToBirthday} ${unit(age.daysToBirthday, "day")}`;
  return `Turns ${age.years + 1} in ${days}, on ${date}.`;
}

// How full each of the 12 months since the last birthday is. On a birthday the
// year just finished, so all of them are.
const segmentFill = (age, index) => {
  if (age?.isBirthday) return 1;
  if (!age || index > age.months) return 0;
  return index < age.months ? 1 : age.monthProgress;
};

export default function ResultPanel({ age, ref }) {
  return (
    <Panel ref={ref} role="status">
      <Years $empty={!age}>
        <strong>{age ? age.years : "--"}</strong> {unit(age?.years, "year")}
      </Years>
      <Rest>
        <span>
          <strong>{age ? age.months : "--"}</strong>{" "}
          {unit(age?.months, "month")}
        </span>{" "}
        <span>
          <strong>{age ? age.days : "--"}</strong> {unit(age?.days, "day")}
        </span>
      </Rest>

      <Track aria-hidden="true">
        {Array.from({ length: 12 }, (_, index) => (
          <Segment key={index}>
            <span style={{ transform: `scaleX(${segmentFill(age, index)})` }} />
          </Segment>
        ))}
      </Track>
      <Message>{birthdayMessage(age)}</Message>

      <Facts>
        <div>
          <dt>Born on a</dt>
          <dd>{age ? age.weekdayBorn : "--"}</dd>
        </div>
        <div>
          <dt>Weeks lived</dt>
          <dd>{age ? number(Math.floor(age.totalDays / 7)) : "--"}</dd>
        </div>
        <div>
          <dt>Days lived</dt>
          <dd>{age ? number(age.totalDays) : "--"}</dd>
        </div>
      </Facts>
    </Panel>
  );
}

const Panel = styled.section`
  padding: 2.5rem;
  border-radius: 20px 20px 100px 20px;
  background: var(--panel);
  color: #ffffff;
  @media (max-width: 480px) {
    padding: 1.5rem;
    border-bottom-right-radius: 72px;
  }
`;

const Years = styled.p`
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.5rem 0.75rem;
  font-size: clamp(1.75rem, 7vw, 2.5rem);
  font-style: italic;
  font-weight: 700;
  strong {
    font-size: clamp(6rem, 28vw, 10rem);
    font-stretch: 125%;
    font-weight: 800;
    line-height: 0.85;
    letter-spacing: -0.04em;
    opacity: ${({ $empty }) => ($empty ? 0.35 : 1)};
  }
`;

const Rest = styled.p`
  margin: 1.25rem 0 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0 1.5rem;
  font-size: clamp(1.375rem, 6vw, 2rem);
  font-style: italic;
  font-weight: 600;
  line-height: 1.2;
  strong {
    font-stretch: 125%;
    font-weight: 800;
  }
`;

const Track = styled.div`
  margin-top: 2.25rem;
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 4px;
`;

const Segment = styled.div`
  height: 12px;
  border-radius: 3px;
  overflow: hidden;
  background: var(--panel-line);
  span {
    display: block;
    height: 100%;
    background: var(--candle);
    transform-origin: left;
    transition: transform 0.4s ease-out;
  }
`;

const Message = styled.p`
  margin: 0.75rem 0 0;
  min-height: 3em;
  line-height: 1.5;
`;

const Facts = styled.dl`
  margin: 1rem 0 0;
  padding: 1.25rem 3rem 0 0;
  border-top: 1px solid var(--panel-line);
  display: flex;
  flex-wrap: wrap;
  gap: 1rem 2rem;
  dt {
    color: var(--panel-muted);
    font-size: 0.875rem;
  }
  dd {
    margin: 0.125rem 0 0;
    font-size: 1.125rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
  @media (max-width: 480px) {
    padding-right: 0;
    gap: 1rem 1.5rem;
  }
`;
