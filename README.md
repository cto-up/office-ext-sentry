# Sentry links

An extension of Office: links to Sentry issues show their title, state and person. One file, `extension.json`: no code, no service. Office keeps the keys and makes the calls.

| File | Holds |
| --- | --- |
| `extension.json` | Which links are Sentry's, what Office asks Sentry, and where each word is in the answer |
| `test/answers/` | The answers of Sentry's API, from [its documentation](https://docs.sentry.io/api/events/retrieve-an-issue/) |
| `test/links.test.mjs` | The links people paste, and what those answers give |

To use it, read [docs/use-it.md](docs/use-it.md).

## Work on it

1. Run `npm install`, then `npm test`.
   Check: the tests pass, and it ends with `0 problems`.
2. Run `npm run dev`, give the address of a test organization, and select **Allow** in the browser.
   Check: **Sentry** is in **Settings › Live links**. Ctrl+C removes it.

> Note: it needs `office-ext` 0.2.1 or later, for `provides.links`.

## Release a version

1. Raise `version` in `extension.json` and `package.json`.
2. Push. Check: **test** is green under **Actions**.
3. Run `npm run submit -- --office <the address of your Office>`, with the provider's key in `OFFICE_PROVIDER_KEY`.
   Check: it prints `Submitted:`, and the address where you follow it.

## License

AGPLv3: see [LICENSE](LICENSE). Copyright (C) 2026 CTO UP.
