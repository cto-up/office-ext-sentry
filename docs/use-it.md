# See what a Sentry link is about

**Outcome:** a link to a Sentry issue shows its title, its state, its person and its level, in cards, pages and chat.

**You need:** **Sentry links**, installed by an administrator, in **Organization › Extensions**.

1. In Sentry, open **Account Settings › Developer Settings › Personal Tokens**, and make a token with **Issue & Event: Read** only.
2. In Office, open **Settings › Live links › Personal**, and add **Sentry**: paste the token, and write your organization as it is
   in the address of Sentry. For `https://acme.sentry.io`, it is `acme`.
   Check: Sentry is listed, and the key is taken.
3. Paste a link such as `https://acme.sentry.io/issues/4242/` in a card.
   Check: it shows the title and the state.
4. Type words of an issue in the link picker, under **Sentry**.
   Check: the issues are listed, 20 at most.

> Note: for a whole team, an administrator adds the key in the team's settings. Use a token of an internal integration then: a
> token of a person stops with their account.

> Note: Office asks `sentry.io`. The makers of this extension receive neither your key nor your issues.

> Note: a Sentry you host yourself is not covered.
