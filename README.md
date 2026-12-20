# Age Calculator App

![Age Calculator App](./screenshot.png)

## Description

Enter a date of birth and see the exact age in years, months and days. Ages are worked out on the calendar, so leap years and months of different lengths are counted correctly.

**Live site:** https://age-calculator-mauve-phi.vercel.app

## Features

- Exact age in years, months and days.
- Progress through the current year of life, with the date of the next birthday.
- Weekday of birth, plus total weeks and days lived.
- Clear messages for missing, impossible and future dates.
- Keyboard and screen reader friendly: press Enter to calculate.
- Responsive layout, with light and dark themes that follow your system setting.

People born on 29 February have their birthday counted on 28 February in non-leap years. Birth years from 1900 onwards are accepted.

## Technologies Used

- [Next.js](https://nextjs.org/): React framework.
- [Styled Components](https://styled-components.com/): CSS-in-JS styling.

## Getting Started

You need [Node.js](https://nodejs.org/) 26.

1. Clone the repository and open it:

   ```bash
   git clone https://github.com/Mukesh-Sharma400/Age-Calculator.git
   cd Age-Calculator
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Start the development server, then open http://localhost:3000:

   ```bash
   npm run dev
   ```

For a production build, run `npm run build` and then `npm start`.

## Checks

```bash
npm test
npm run lint
```

## Author

[Mukesh Sharma](https://mukesh-sharma.vercel.app/)
