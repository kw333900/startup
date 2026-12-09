# T.N. Ratings

[My Notes](notes.md)

T.N. Ratings is predicated on the concept of ***Temet Nosce*** (T.N.), a latin phrase which means ***Know Thyself***. Rating things shows what you value and why you value it. Knowing what you value helps you know yourself better and align your values with what is real, true, good, just, and beautiful. (This version will only provide functionality for movie ratings and expand in the future.)

> [!NOTE]
> This is a template for your startup application. You must modify this `README.md` file for each phase of your development. You only need to fill in the section for each deliverable when that deliverable is submitted in Canvas. Without completing the section for a deliverable, the TA will not know what to look for when grading your submission. Feel free to add additional information to each deliverable description, but make sure you at least have the list of rubric items and a description of what you did for each item.

> [!NOTE]
> If you are not familiar with Markdown then you should review the [documentation](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax) before continuing.

### Elevator pitch

You've probably watched hundreds (or even thousands) of movies in your lifetime. But if I asked you, "What are your top 10 all-time favorite movies and what did you learn from them?", the hamster in your brain would run the wheel for 67 seconds and then blow up. You watch a movie and forget about it a few months later. Think of all the profound lessons and cinematic experiences from the life-affecting films you've seen that are lost in your hamster brain! 

THE SOLUTION: T.N. Ratings lets you rate every movie 0-10 according to your own 'Rating Philosophy' page, record how it impacted you, and then automatically sorts it into your 'MyRatings' page, so they'll never be lost. Then, on the 'Groups' page, you can see all the ratings of your family and friends in real time. 

T.N. Ratings: Don't just watch movies. Remember them.

### Design

<img src="public/specimage.png" alt="Design image" width="300">



### Key features

- Secure login over HTTPS
- Allows each user to create their own 'Rating Philosophy' page (viewable by all other group members in real time)
- Ability to quickly add to 'MyRatings' page
- All ratings persistently stored to T.N. Database
- Ability to join groups with other users to see their ratings as well
- Ability to create a group and add other users by group name
- Asynchronous messages to other group members when a rating is added

### Technologies

I am going to use the required technologies in the following ways.

- **HTML** -  Uses correct HTML structure for application with HTML pages for the following:
  - login
  - 'MyRatings'
  - 'Groups'
  - 'MyAccount' + 'Rating Philosophy'
- **CSS** - Application stying that uses good whitespace and contrasted colors so that buttons such as 'Add Rating' or 'Join Group' are easily found.
- **React** - React is used for simple display and UI functionality with adding to, searching, and viewing Ratings pages.
- **Service** - Backend service with endpoints for:
  - register
  - login
  - add rating
  - join group
  - create group
  - displaying a random quote using the https://quote.cs260.click service
- **DB/Login** - T.N. Database registers and logs in users. Securely stores user info. Persists all ratings. Can't add or join unless authenticated.
- **WebSocket** - When any group member adds a rating, every other group member is notified.

## 🚀 Specification Deliverable

> [!NOTE]
> Fill in this sections as the submission artifact for this deliverable. You can refer to this [example](https://github.com/webprogramming260/startup-example/blob/main/README.md) for inspiration.

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Git commit requirement)
- [x] Proper use of Markdown
- [x] A concise and compelling elevator pitch
- [x] Description of key features
- [x] Description of how you will use each technology including your 3rd party API and use of WebSocket
- [x] One or more rough sketches of your application. Images must be embedded in this file using Markdown image references.

## 🚀 AWS deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] **Rented EC2 server** - t2.nano server (cheapest) rented.
- [x] **Leased domain name** - Domain name with .click purchased for 3.00 USD.
- [x] **Server accessible** from my domain: [https://tnratings.click/](https://tnratings.click/) - Made the server accessible from a secure HTTP domain.

## 🚀 HTML deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **HTML pages** - Made 4 html pages (index, myratings, groups, & about).
- [x] **Proper HTML element usage** - Images and other elements inserted.
- [x] **Links** - Link to related YT video included on about page.
- [x] **Text** - Text is formatted.
- [x] **3rd party API placeholder** - Random quote.
- [x] **Images** - Image is included in about page.
- [x] **Login placeholder** - On home page.
- [x] **DB data placeholder** - On myratings and groups pages.
- [x] **WebSocket placeholder** - On groups pages when a fellow group member rates a new movie. 

## 🚀 CSS deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **Visually appealing colors and layout. No overflowing elements.** - Colors that I personally like. 
- [x] **Use of a CSS framework** - CSS classes used.
- [x] **All visual elements styled using CSS** - CSS file for each corresponding HTML page. 
- [x] **Responsive to window resizing using flexbox and/or grid display** - Flexbox used. 
- [x] **Use of a imported font** - Playfair Display.
- [x] **Use of different types of selectors including element, class, ID, and pseudo selectors** - Selectors appropriately used. 

## 🚀 React part 1: Routing deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **Bundled using Vite** - Installed Vite and adopted its file structure. 'npm run build' translated JSX into JS and bundled the CSS and libraries into dist folder.
- [x] **Components** - Created 4 separate component files (each with its own 'main' HTML): login.jsx, groups.jsx, myratings.jsx, & about.jsx. While app.jsx contains the 'header' and 'footer' HTML.
- [x] **Router** - Wrapped the app function in app.jsx with 'BrowserRouter' to use routing. 'NavLink' replaced old 'a' tags so that clicking one changes the URL and swaps the component without asking the server for a new page every time. 

## 🚀 React part 2: Reactivity deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **All functionality implemented or mocked out** - JS and React used so that web app is fully functional for single user. Ratings stored in local storage. 'setInterval' used to simulate rating notifications from other group members (WebSocket will do this later). Added placeholder for random quote API.
- [x] **Hooks** - 'useState' used for login state, form inputs, ratings, criteria, selected group and member. 'useEffect' used to save ratings and criteria when they change. 

## 🚀 Service deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **Node.js/Express HTTP service** - A Node/Express service in `service/index.js` listens on port 4000.
- [x] **Static middleware for frontend** - The service serves the built React app from its `public` folder.
- [x] **Calls to third party endpoints** - The login page fetches a random quote from `quote.cs260.click`.
- [x] **Backend service endpoints** - Endpoints for accounts, ratings, criteria, and groups, with data held in memory for now.
- [x] **Frontend calls service endpoints** - Login, MyRatings, and Groups all get and save their data through the service instead of `localStorage`.
- [x] **Supports registration, login, logout, and restricted endpoint** - Users can create an account, log in, and log out. The ratings, criteria, and groups endpoints return 401 without a valid login cookie.
- [x] **Uses BCrypt to hash passwords** - Passwords are hashed with `bcryptjs` before they are stored.

## 🚀 DB deliverable

MongoDB persistence is implemented and deployed. It was verified locally by logging in again and confirming that ratings and criteria remained after restarting the service.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **Stores data in MongoDB** - `service/database.js` connects to the `tnratings` database. User ratings, criteria, and group membership are saved in MongoDB and persist after restarting the service.
- [x] **Stores credentials in MongoDB** - The `user` collection stores account records with bcrypt password hashes and authentication tokens. Logging in again after restarting the service confirmed that credentials persist.

## 🚀 WebSocket deliverable

The WebSocket deliverable is implemented, tested with two accounts, and deployed at [https://tnratings.click](https://tnratings.click). The AWS instance passed both status checks after deployment.

- [x] **Prerequisites** - Simon WebSocket is deployed at [https://simon.tnratings.click](https://simon.tnratings.click), and the Startup changes are committed.
- [x] **Backend listens for WebSocket connection** - `service/peerProxy.js` accepts authenticated connections at `/ws` and checks group membership.
- [x] **Frontend makes WebSocket connection** - The Groups page connects to `/ws`; Vite proxies WebSocket requests to the service during development.
- [x] **Data sent over WebSocket connection** - After a rating is saved, the service sends its details to connected users who share a group with the rater.
- [x] **WebSocket data displayed** - The Groups page displays live rating notifications and reconnects if the connection drops.
- [x] **Application is fully functional** - Verified real-time rating notifications between two accounts locally and on the deployed site.
