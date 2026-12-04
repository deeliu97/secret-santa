# Secret Santa Draw

A number-only draw for 33 participants. The GitHub Pages frontend contains no names or assignments. A Google Apps Script web app keeps the shared draw state and returns the fixed recipient number for a participant number.

## GitHub Pages

1. Create a public GitHub repository named `secret-santa` under `deeliu97`.
2. Add the files in this folder and push them to the `main` branch.
3. In the repository, open **Settings > Pages** and publish from the `main` branch, root folder.
4. The project site will be available at `https://deeliu97.github.io/secret-santa/` after Pages finishes building.

## Draw service

1. Create a Google Apps Script project at [script.google.com](https://script.google.com/).
2. Copy `backend/Code.gs` into its `Code.gs` file and save.
3. Run `setupDraw` once from the Apps Script editor and approve the requested permissions.
4. Deploy the project as a web app, executing as the script owner, with access set to **Anyone**. If your Google Workspace policy does not allow this access setting, ask your administrator about an approved alternative.
5. Copy the deployed URL ending in `/exec` into `index.html`, replacing `PASTE_DEPLOYED_WEB_APP_URL_HERE`.
6. Commit and push the updated `index.html` to GitHub.

The recipient numbers form a random permutation of 1-33 with self-assignments excluded. Participants enter their own number to look up their fixed assignment, then use the recipient number in the Absalon sheet. Names stay in the Absalon sheet.

Anyone who can open the page can look up any participant number and see that participant's assignment. This is the trade-off for not requiring private codes or sign-in.

Do not run `setupDraw` a second time for the same draw. It will refuse to overwrite an existing draw. To start over, remove the `secretSantaDrawState` script property in **Project Settings > Script Properties**, then run `setupDraw` again and send the new codes.

The Apps Script account owner controls the draw service and can technically inspect its state. Do not put names or other personal information in the script properties or public repository.