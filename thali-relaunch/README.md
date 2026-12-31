# Thali — Every meal matters
A charity-first relaunch of Piyush Sahu's original Thali project for Step2gether Social Foundation. This version is deliberately placed under `thali-relaunch/` so the original pages and assets remain untouched.

## What works in this MVP

- **Surplus food donation:** requests from restaurants, messes, hostels and events with portion estimates, preparation time, pickup deadline, storage information, allergens, address and donor safety declarations.
- **Sponsorship:** pledge a rupee amount and indicate a preferred distribution area (hospital surrounds, railway station surrounds, community area). Optional estimator divides the pledge by a donor-entered assumed per-meal amount. No funds are charged.
- **Student support:** request help with meals or essentials, or offer support, mentoring and opportunities.
- **Volunteer / partnership / contact:** structured enquiry forms.
- **Private tracking:** opaque UUID references, redacted status and estimated vs actually distributed meal counts. Never share the private reference publicly.
- **Coordinator workspace:** review and filter requests, assign a food collector, record a safety review, confirm collection or funding, close with verified distributions and coordinator notes.
- **Impact:** counts completed food rescues, completed sponsored drives, verified actual portions served and completed student assistance requests. All other steps are excluded. In live mode, a single DynamoDB transaction checks the previous request version, appends an audit record, reserves a unique normalized distribution reference, and updates impact counters.
- **Preview:** clearly labeled session-only data; no real donation requests are sent. Use fictional details. The generated hero is an illustration, not evidence of actual foundation activity.

The original `-THALI.NEW` and `Thaali` project established affordable meals and reducing food waste. `SpoonShare_` was reviewed for its donor-to-recipient/NGO concept; no Flutter/Firebase code, UI or assets were copied.

## Run locally

Requires Node 20+ and Python 3.12+; no frontend dependencies.

```sh
cd thali-relaunch
npm ci --ignore-scripts
npm run build
python3 -m http.server 4173 --directory dist
```

Open http://localhost:4173 and use the Team workspace link in the same browser tab to exercise the demo workflow. Close the tab to end the demo session. To clear its data sooner, clear the site's session storage.

```sh
npm test                    # pure backend validation and mocked API / transaction tests
node tests/preview.cjs       # preview request workflow and counters
node --check web/app.js
node --check web/team.js
```

Optional browser smoke test: install Playwright and Chromium in a developer environment with approval, start the server above, and run `node tests/browser.cjs`. Set `CHROMIUM_PATH` only if using a separate executable. The smoke test uses fictional data. It was authored but could not execute here because the installed Chromium launcher had no browser binary. No browser render is claimed.

## AWS plan (not deployed)

Amplify Gen 3 static hosting, Amazon API Gateway HTTP API, synchronous Lambda (Python), DynamoDB on-demand with encryption and PITR, invitation-only Cognito with TOTP MFA, limited logging and a scoped Lambda role. The separate backend SAM stack makes the verified ledger transaction explicit; there is no Amplify-managed DB. Neither AWS resources nor real data have been provisioned.

### Before deployment

- Get foundation approval for registration claims, full legal name, contact channels, applicable food safety / distribution practices, hospital/railway-site permissions, privacy and retention policy, donation account and receipt policy. Do not advertise a tax deduction or foreign-donation capability without verification.
- Confirm AWS app name and account/region, budget/usage alerts and resource approval; inspect IAM and costs.
- Validate the SAM template using an approved local validator (SAM and cfn-lint), applicable cfn-guard policies, and AWS service change-set validation. YAML syntax and route assertions passed locally, but full CloudFormation schema/guard/service validation is pending. Use a short stack name (e.g. thali-preview) for the generated Lambda name.
- Use a separate preview environment and test with fictional data first. Review abuse protection and request quotas; throttling is present, but CAPTCHA/bot mitigation, notification delivery, and monitoring alarms are not implemented yet.

### Preview deployment sequence (requires AWS account approval)

1. Verify CLI credentials using `aws amplifygen3 app list`. From `thali-relaunch/`, create a confirmed app name (currently suggested `thali-step2gether` in amplify.jsonc) and deploy the **preview** environment with `aws amplifygen3 deploy`. It is session-only until configured. Use the exact stable HTTPS environment origin returned by Amplify.
2. Build and deploy the backend with AWS SAM, reviewing the change set before executing:
   ```sh
   sam build --template-file template.yaml
   sam deploy --guided --capabilities CAPABILITY_IAM
   ```
   Set `FrontendOrigin` to the verified preview origin without a slash and choose an available `CognitoDomainPrefix`. These commands create potentially billable resources; do not execute without consent. Read `ApiBase`, `CognitoDomain`, `CognitoClientId` and `UserPoolId` from stack outputs.
3. Set the three public build variables for the preview environment (not secrets):
   ```sh
   aws amplifygen3 var set THALI_API_BASE "<ApiBase>" -e preview
   aws amplifygen3 var set THALI_COGNITO_DOMAIN "<CognitoDomain>" -e preview
   aws amplifygen3 var set THALI_COGNITO_CLIENT_ID "<CognitoClientId>" -e preview
   aws amplifygen3 deploy
   ```
4. Create authorised users in the Cognito console using the UserPoolId, and add them to the `Coordinators` group. Confirm invitation and TOTP setup; never put passwords or tokens in the repository. Team page uses OAuth authorization-code flow with PKCE and short-lived access tokens, which expire after 15 minutes. Confirm the callback and logout are exactly `<FrontendOrigin>/team.html`.
5. Smoke test public intake (fictional request), redaction, authorized/unauthorized API access, staff status changes, duplicate distribution prevention, rejection/cancellation, and confirmed aggregate increments against the actual preview AWS resources. Ensure staff can handle and remove test records using a documented admin process before going live. Establish budget/alarms, an approved abuse-prevention policy and retention workflow. Confirm production separately; do not expose the preview table to production.

## Pilot scope and important limitations

- The team manually reviews each request and contacts the donor. There is no automatic WhatsApp/SMS/email, dispatch map, warehouse/inventory control, real-time driver location or external payment gateway.
- Meal pledge estimates and food portions offered are not actual impact; only coordinators can confirm the actual distribution. Use one request for one independently counted distribution; multi-donor pooled drives/allocations and corrections or reversals of closed records need a future reviewed ledger workflow.
- Student support is an enquiry workflow, not a scholarship approval or money transfer. Do not collect identity documents or sensitive student data.
- Food safety declaration is a screening aid, not certification; foundation staff must follow their approved procedure and decline unsuitable food.
- The original menu and checkout are preserved as legacy pages, but are not part of the charity workflow. Section 8 status is foundation-provided and needs verified registration details before launch. Payment instructions, official receipt details, partner names and real impact numbers are intentionally not invented.
- Public intake should have abuse protection and ongoing response coverage before wide public launch. The current Lambda sets request size and input limits and API Gateway throttles, but that is not complete anti-abuse protection.
