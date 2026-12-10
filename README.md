# GameShelf Web App
GameShelf is a web application born from my love of video games and 
my desire for a better way to keep track of the titles I own and play. 
The application's primary goal is to help gamers who use multiple platforms—such as 
Xbox, PlayStation, PC, or Nintendo—organize their games in one place. 
Instead of having to remember which games they own on each platform, 
users can create a personal library to add their games and their experiences with each one.

Each user can add a game to their library using a search bar which shows game results from an external API,
this API will provide the title of the game, an API id and the cover of the game, therefore the user will
provide their experience with each game such as, playtime, the platform they are playing on, status, personal 
ratings, and comments.
This allows users to track details of the games they own.
For instance, a user can mark a game as "Playing" while playing it and later switch the status to "Completed" upon finishing. 
They can also update playtime, ratings, or comments as they progress through the game.

The web application is also designed to help gamers who have limited free time or 
simply face an overwhelming number of choices. 
A large collection can make it difficult to decide what to play, 
especially when titles are spread across different platforms. 
By keeping everything organized in a single library, users can see what games they have available, 
track completed games, and decide which ones to prioritize. 

GameShelf will also feature a wishlist where users can list games 
they do not yet own but would like to buy or play in the future. 
Users will be able to search for their desired games through a search bar, 
same search bar used to add a game to their library.

This web application is designed for individual users; 
each user will have their own account, personal game library, and personal wishlist.
Users can create an account, log in, add games to their library, view and manage their games, 
update information on specific titles, remove games they no longer wish to keep, and maintain a separate wishlist. 
These would be the basic functions of the project for now, 
but I would like to enhance it further by adding different features over time.

## Business Rules
* A user may add zero or many user_game records.
* Each user_game record must belong to exactly one user.
* A game may appear in zero or many user_game records.
* Each user_game record must refer to exactly one game.
* A user may add zero or many games to their wishlist.
* Each wishlist record must belong to exactly one user.
* A game may appear in zero or many wishlist.
* Each wishlist record must refer to exactly one game.


The `ERD` bewlow illustrates the entities, their attributes, and their relationship between them.

![ERD of gameshelf](/public/Images/GameShelf-Chart.jpeg)

The database relations below illustrates how the `user_game` and `wishlist` tables are related to the
`user` and `game` tables.
![Relations for gameshelg](/public/Images/Relations-for-gameshelf.jpeg)

## Database Implementation
The GameShelf database was implemented using MySQL. It contains four tables, `user`, `game`, `user_game`, and `wishlist`.
The `user_game` table connects users to the games and stores personal experience about each game such as
`playtime`, `status`, `rating`, `comment`, and the `platform` they are playing on. The `wishlist` table connects users to
the games they want to acquire and play. Both tables references `user` and `game` tables trough foreign keys `user_id` and `game_id`, 
setting both keys as primary keys to prevent duplicate entries for the same user and game.
The database statements are avaliable in [schema.sql](schema.sql).

Below there is an output for `SHOW TABLES` confirming all four tables were succesfully created.

![output of SHOW TABLES](/public/Images/show_tables.png)

 ## How to run program Locally

### 1. Download the project
Download or clone this repository and open the project folder in VS Code.

### 2. Install the required tools
You will need:

- A recent version of Node.js with npm.
- MySQL Server.
- VS Code with the Live Server extension.
- A Twitch account for the IGDB integration.
- Postman, optionally, to test the backend routes.

### 3. Install the project dependencies
Open the terminal in the project root, where `package.json` is located, and run:

```bash
npm install
```

This installs the project's dependencies. MySQL Server must be installed separately.

### 4. Set up the database
Open MySQL and use the statements in `schema.sql` to create the `gameshelf` database and its four tables:

- `user`
- `game`
- `user_game`
- `wishlist`

Run the statements in the order they appear in the file. All four tables should exist before running the application, even though the wishlist functionality is not complete yet.

### 5. Obtain the IGDB credentials
Create a Twitch account and register an application in the Twitch Developer Console. Select the Confidential client type, then obtain the application's Client ID and generate a Client Secret.

The backend uses these credentials to request an access token and search for games through IGDB.

### 6. Configure the environment variables
Create a file named `.env` in the project root, at the same level as `index.js`.

Add the following and replace the placeholder values with your own credentials:

```env
PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=gameshelf

IGDB_CLIENT_ID=your_client_id
IGDB_CLIENT_SECRET=your_client_secret
```

Use the MySQL username and password configured on your computer. Keep the port set to `3000`, since the frontend currently sends requests to that port.

Do not upload your `.env` file to GitHub.

### 7. Start the backend
Make sure MySQL is running. Open a terminal in the project root and run:

```bash
npm run dev
```

The terminal should show a message indicating that the server started on port 3000. Keep this terminal running while using the application.

### 8. Start the frontend
In VS Code, right-click `public/login.html` and select **Open with Live Server**.

The frontend runs through Live Server, while the backend runs through Node.js. Both need to be running for the application to work.

### 9. Try the application
Register an account. Afterward, the application opens the Add Game form.

Type at least two characters in the game search field and select a game from the results. Enter your personal statistics and click **Add Game**.

The form accepts:

- Playtime as a whole number of zero or more.
- Status as `Backlog`, `Playing`, `Completed`, or `Dropped`.
- The platform you play on.
- An optional rating from 1 to 5.
- An optional comment of up to 255 characters.

A success message confirms that the game was added to your library in the database. The current interface does not display the saved game as a new card yet.

You can check the saved records in MySQL or use Postman to test the backend routes.

## Current Limitations and Future Work
Registration, login, game search, and adding games to a user's library work through the frontend. Reading, updating, and deleting library entries are implemented in the backend and have been tested with Postman.

The library and game details pages still contain static examples. My next step is to display each user's saved games and connect the Update and Remove buttons to the backend. I also want to add a confirmation message before removing a game.

Updates and removals apply to the user's library entry in `user_game`, rather than the shared record in `game`. This preserves the game information and other users' library entries.

The wishlist database table and interface exist, but the wishlist functionality is not complete. I plan to connect it to the game search and allow users to add and remove games. Some navigation controls, including Cancel and Logout, also still need to be connected.

Currently, user information is stored in localStorage after login or registration. The backend does not yet verify user sessions. I plan to implement proper authentication and authorization before making the application available for public use.

Other improvements include stronger input validation, clearer error messages, and a layout that works better on smaller screens. I plan to continue developing GameShelf after the semester as a personal project.

I also plan to add an account settings page where users can update their username, email, and password, or delete their account if they wish.