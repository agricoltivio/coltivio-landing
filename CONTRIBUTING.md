# Contributing to coltivio-landing

Thanks for your interest. Bug fixes and small improvements can go straight to a PR. For larger changes, open an issue first.

## Setup

**Prerequisites:** Node.js 20+, pnpm 9+

```sh
git clone https://github.com/agricoltivio/coltivio-landing
cd coltivio-landing
pnpm install
cp .env.example .env
pnpm dev   # http://localhost:4321
```

## Translations

All copy lives in `src/i18n/translations.ts` as a single typed object. When adding or changing strings, update all four languages (`de`, `fr`, `it`, `en`), or mark missing ones with a `// TODO` comment.

## Before submitting a PR

```sh
npx tsc --noEmit
```

PRs are merged with squash merge — only the PR title and description matter.

## License

Coltivio is published under the GNU Affero General Public License, version 3,
with an additional app-store distribution permission and a trademark term. See
[LICENSE](LICENSE) for the full terms and [LICENSE-AGPL](LICENSE-AGPL) for the
AGPL text.

Contributions are accepted under the Coltivio Contributor License Agreement,
see [CLA.md](CLA.md). In short: you keep the copyright in your contribution, and
you grant Verein AgriColtivio a perpetual, sublicensable license to distribute
it, including under a future license adopted by the association's general
assembly under Art. 15 of its statutes.

The CLA has to be accepted once, on your first pull request. Contributions are
voluntary and create no claim to remuneration.
