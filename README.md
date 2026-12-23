# LessonLeaf Community

A small, local-first English lesson-planning tool extracted from the LessonLeaf RPH application developed for educators in Malaysia. This community edition is an initial release, distinct from the private hosted application.

## Features

- Measurable, teacher-editable English lesson objectives
- Teaching stages with an exact total lesson duration
- A local preview and editable Microsoft Word (.docx) export
- No accounts, cloud services, AI keys, or pupil records required

## Run locally

Use Node.js 20+ for tests and Python 3 for the optional local web server.

```sh
npm test
npm start
```

Then open http://127.0.0.1:8080. No npm dependencies are required. The planning suggestions are rule-based and should be adapted by a teacher; the project does not claim official curriculum alignment or approval.

## Maintainer roadmap

- Add editable weekly plans and more differentiated activities
- Improve print fidelity and accessible mobile layouts
- Add more automated tests around document exports
- Invite feedback from educators; document real adoption as it occurs

## Privacy

The community edition contains no school, teacher, or pupil records. All lesson input stays in the browser. Do not put personal pupil information, credentials, or copyrighted learning materials in public issues.

## Contributing

See CONTRIBUTING.md. This initial release is intended to grow through genuine feedback and maintenance. No user or adoption statistics are claimed.

## Licence

The limited Community edition is offered under the MIT licence; see LICENSE. The hosted production app, private data, and separate premium features are not part of this repository.
