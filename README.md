# TodoTest QA Assignment

## Stack
- Playwright (TypeScript)

## Implemented tests
- Open login page
- Open register page
- Register new user

## How to run

Install dependencies:
npm install

Run tests:
npx playwright test

Run in UI mode:
npx playwright test --ui

## Test documentation

Checklist:
(https://docs.google.com/document/d/1_RrKozctmWn9RQfM6yFbibYmwiS8q6690IXyeupsMP0/edit?tab=t.0)

Bugs:
(https://docs.google.com/document/d/1sXo8ceomto4rm5SMsitoCyXkvpHu8AaWfiX-oTOZlsU/edit?tab=t.0)


## Notes

Only core happy-path flows were automated due to time constraints.
Priority was given to authentication and basic navigation.
## Improvements

- Improve validation messages clarity
- Add loading indicators during actions
- Stabilize redirects after registration/login
- Improve UI handling for long task names