# Upload to GitHub

Use this project name on GitHub:

```text
cas9-the-future-sickle-cell
```

Use this display title or description:

```text
Cas9 The Future (Sickle Cell): an educational CRISPR-Cas9 guide RNA design project for HBB.
```

## Option 1: GitHub Website Upload

1. Go to https://github.com/new
2. Repository name: `cas9-the-future-sickle-cell`
3. Description: `Cas9 The Future (Sickle Cell): an educational CRISPR-Cas9 guide RNA design project for HBB.`
4. Choose Public.
5. Do not add a new README, `.gitignore`, or license on GitHub because this folder already has project files.
6. Create the repository.
7. Click `uploading an existing file`.
8. Upload the contents of this folder.
9. Commit the upload.

## Option 2: Command Line

If Git is installed later, run these from inside this folder:

```powershell
git init
git add .
git commit -m "Add Cas9 The Future sickle cell project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/cas9-the-future-sickle-cell.git
git push -u origin main
```

## GitHub Pages

After upload:

1. Open repository Settings.
2. Go to Pages.
3. Source: Deploy from a branch.
4. Branch: `main`.
5. Folder: `/root`.
6. Open the site at:

```text
https://YOUR-USERNAME.github.io/cas9-the-future-sickle-cell/site/
```

