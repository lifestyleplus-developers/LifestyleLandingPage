# Apps pages

This folder holds the plain web pages that each app needs for the app stores and its users: help, privacy policy, terms of use and how to delete an account. Each app gets its own folder here, for example `mise-tasks/`.

`(apps)` is a route group. The brackets mean Next.js leaves the folder out of the address, so `app/(apps)/mise-tasks/privacy/route.js` is served at `/mise-tasks/privacy`.

The pages are `route.js` files, not `page.js`. A `page.js` is shown inside the site's root layout, which adds the menu, lowercase text and custom cursor. A `route.js` returns its own HTML, so these pages stay plain and no existing file has to change.

Folders and files that start with `_` get no address. `_shared/` holds the company details and the HTML template that every app uses. Each app's `_app.js` holds that app's name, pages and values.

## Adding another app

1. Copy `mise-tasks/` to a new folder named after the app, for example `my-app/`.
2. Change `_app.js`: the name, the base path, the pages and the values.
3. Change the text in each `route.js`.
4. Open the four addresses in a browser and click through the links between them.

**An address must never change or go away once an app is in a store, because Apple, Google and every installed copy of the app link to it.** If a page has to move, keep the old address working.

Nothing on the website links to these pages, on purpose. Each page also asks search engines not to list it (`noindex`).
