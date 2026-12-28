# Sentry links

An extension of Office: links to Sentry issues show their title, state and person. One file, `extension.json`: no code, no service. Office keeps the keys and makes the calls.

| File | Holds |
| --- | --- |
| `extension.json` | Which links are Sentry's, what Office asks Sentry, and where each word is in the answer |
| `test/answers/` | The answers of Sentry's API, from [its documentation](https://docs.sentry.io/api/events/retrieve-an-issue/) |
| `test/links.test.mjs` | The links people paste, and what those answers give |

To use it, read [docs/use-it.md](docs/use-it.md).

## Work on it

1. Run `make install`, then `make test`. `make` alone lists every command.
   Check: the tests pass, and it ends with `0 problems`.
2. Run `make dev OFFICE=<address>`, with the address of a test organization, and select **Allow** in the browser.
   Check: **Sentry** is in **Settings › Live links**. Ctrl+C removes it.

> Note: it needs `office-ext` 0.2.1 or later, for `provides.links`.

> Note: to give the address once for all: `git config office.address <address>`. Without `make`, as on Windows, `package.json` has the same commands: `npm run dev`.

## Release a version

1. Raise `version` in `extension.json` and `package.json`.
2. Push. Check: **test** is green under **Actions**.
3. Run `make submit OFFICE=<address of your Office>`, and paste the provider's key, or have it in `OFFICE_PROVIDER_KEY`.
   Check: it prints `Submitted:`, and the address where you follow it.

## License

AGPLv3: see [LICENSE](LICENSE). Copyright (C) 2026 CTO UP.
