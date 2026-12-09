# CS 260 Notes - I love web programming

This file represents what I have learned about web programming.

- [My startup](https://tnratings.click)
- [My simon](https://simon.tnratings.click)

## Helpful links

- [Course instruction](https://github.com/webprogramming260)
- [Canvas](https://byu.instructure.com)
- [MDN](https://developer.mozilla.org)

## AWS

Interesting things I have learned about AWS

## HTML

Interesting things I have learned about HTML:

- You can have JS and CSS in an HTML file. But you cannot have HTML in a JS or CSS file.

## React

Interesting things I have learned about React:

- Reactivity of an application is more than just a button 'reacting' and changing color when you hover over it.
It is when the data under the hood is accurately changed and reflected after the user has changed it (logged in, recorded a score, etc.).

## MongoDB and the Startup DB deliverable

- Keep `dbConfig.json` out of GitHub. The startup repository ignores this filename, including `service/dbConfig.json`.
- The backend connects to the `tnratings` database through `service/database.js`.
- User documents contain bcrypt password hashes, authentication tokens, ratings, and criteria.
- Group membership is stored in MongoDB. Default groups are inserted only when they do not already exist, so app restarts preserve membership changes.
- Users can create a group; its creator is added as the first member, and other users can join by entering its name.

## WebSocket and the Startup WebSocket deliverable

- The Startup service authenticates `/ws` connections with the same HTTP-only login cookie used by the API.
- When a rating is saved, the backend notifies connected users who share a group with the rater. The Groups page displays these messages in real time.
- Vite proxies `/ws` to the local service during development; production uses the same secure site connection.
- Verify the feature with two logged-in accounts that share a group: add a rating from one account and watch the other account's Groups page.

