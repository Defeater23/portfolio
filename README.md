# Krrish Gupta | Developer portfolio

My portfolio brings together my projects, technical skills, education, and work with the IEEE GRSS Student Chapter at Manipal University Jaipur.

The site uses HTML, CSS, and vanilla JavaScript. It includes a light and dark theme, an interactive biography, and a filterable toolbox. All images and fonts are stored locally. No build step, API keys, or package installation are required.

## Interactive projects

- **[Astrix](https://github.com/Defeater23/Astrix)** lets visitors test a spending limit and an approved recipient list using simulated transactions.
- **[LaterAlligator](https://github.com/Defeater23/LaterAlligator)** shows how planned attendance changes the final percentage and whether a target is achievable.
- **[EmoStar](https://github.com/ameya-workwork/emostar_pbl_3)** lets visitors explore a week of sample journal entries and emotion labels.

The demos run locally in the browser. The biography terminal responds to a fixed list of commands. Try `help`, `campus`, or `android`.

## Preview locally

Open `index.html` in a browser. For a local HTTP preview, open the project folder in a terminal and run the following command with Python 3 installed.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Visit [the local preview](http://127.0.0.1:8000). Use `Ctrl+C` to stop the server.

## Edit the portfolio

| File | Contents |
| --- | --- |
| `index.html` | Page copy, social links, education, certificates, and project templates |
| `style.css` | Typography, colors, themes, and responsive layouts |
| `site.js` | Project demos, GitHub links, terminal responses, and toolbox categories |
| `assets/` | Illustrations, icons, fonts, and their license files |
| `Krrish-Gupta-Resume.pdf` | Résumé linked from the header |

Keep the asset folder intact and preserve the filenames and their capitalization. To update the résumé, replace the PDF with a new one of the same name or change the link in `index.html`.

## Upload to GitHub

1. Extract the ZIP and open the folder containing `index.html`.
2. [Create an empty repository](https://github.com/new) or open the repository you want to use.
3. Open the file upload screen. Drag the contents of the extracted folder, including `assets/`, into the upload area. Keep `index.html` at the top level of the repository.
4. Review the files and commit the changes. Before making the repository or website public, review the email address, résumé, and academic information included in the source.

## Publish with GitHub Pages

Open **Settings → Pages** in the repository. Choose **Deploy from a branch**, select the branch containing the files (usually `main`), set the folder to **/ (root)**, and save. The page will show the website URL once deployed.

See GitHub’s guides to [uploading files](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository) and [configuring GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
