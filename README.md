# Arya Badugu · Portfolio

A static portfolio built with HTML, CSS and vanilla JavaScript. The checked-in HTML works directly on GitHub Pages. JavaScript adds the theme switcher, filters, dialogs, skill highlighting and motion. The page content remains available without it.

## Files

~~~text
index.html                         Portfolio page
404.html                           GitHub Pages not-found page
content.js                         Editable portfolio content and links
styles.css                         Layout, themes and responsive styles
app.js                             Interactive features
assets/favicon.svg                 Site icon
assets/Arya_Badugu_Resume.pdf        Add your resume here
robots.txt                         Crawler instructions
sitemap.xml                        Site URL
.nojekyll                          Serve the static files directly
tools/sync-content.cjs              Refresh checked-in HTML after content edits
tools/visuals.cjs                   SVG diagram templates
tools/verify-browser.cjs            Optional browser checks
VERIFICATION.md                    Test results and remaining items
~~~

## Edit content

1. Update the facts, project descriptions, skills, dates and links in **content.js**.
2. Fill in **person.email** and **person.linkedin** when those details are available.
3. Replace each project’s **url** with its verified repository URL. The current links point to the supplied GitHub profile.
4. Add **assets/Arya_Badugu_Resume.pdf** with that exact filename.
5. Confirm **person.canonical** if the site URL changes. Use a trailing slash.
6. Refresh the static HTML and metadata from the project folder.

~~~powershell
node tools/sync-content.cjs
~~~

The generated files are checked in. Hosting needs no build command or runtime packages. Run the sync command again whenever you edit content, then commit the updated files.

The first visit follows the system color preference, with dark as the fallback. The theme toggle remembers the visitor’s choice.

## Preview locally

Open **index.html** in a browser, or serve the folder locally.

~~~powershell
python -m http.server 8000
~~~

Visit [http://localhost:8000](http://localhost:8000).

## Verify

With Node.js 22 or later and Microsoft Edge installed on Windows, run

~~~powershell
node tools/verify-browser.cjs
~~~

To save viewport screenshots in the ignored **.preview** folder, run

~~~powershell
node tools/verify-browser.cjs --screenshots
~~~

Set **EDGE_PATH** to the Edge executable if it is installed outside the usual locations. The test covers the requested widths, themes, keyboard interactions, reduced motion and the no-JavaScript view.

## Deploy to GitHub Pages

The intended repository is **AryaBadugu/AryaBadugu.github.io**. Create it on GitHub if it does not already exist. The commands below assume a new, empty remote repository and the local project folder as the current directory.

After adding the resume and updating content, run

~~~powershell
node tools/sync-content.cjs
git add -- index.html 404.html content.js styles.css app.js assets robots.txt sitemap.xml .nojekyll README.md VERIFICATION.md tools .gitattributes .gitignore
git commit -m "Update portfolio content"
git remote add origin https://github.com/AryaBadugu/AryaBadugu.github.io.git
git push -u origin main
~~~

If there are no new changes to commit, skip the add and commit lines. If **origin** is already configured, check it with **git remote -v** before pushing.

For an existing repository with its own history, clone it first and review its files before copying the portfolio files into it. Commit and push from that clone using its existing branch and remote. Avoid force-pushing over an existing site.

In the repository’s **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/ (root)**, then save. The expected site URL is [https://aryabadugu.github.io/](https://aryabadugu.github.io/). Check the Pages deployment status and the live site after publishing.

No remote was added or pushed during this work.
