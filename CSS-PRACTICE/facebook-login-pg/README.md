# Facebook Login Page – Front-End Design Exercise

A static HTML5 + CSS replica of the Facebook login page, built purely as a
UI/layout practice project. It is **not affiliated with Meta**.

> **Important:** the form is a dummy. It does not authenticate, collect,
> store or transmit anything (`js/main.js` cancels submission). Do not host
> this page on a domain that imitates Facebook, and never enter real credentials.

## Structure

```
facebook-login-clone/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js          # blocks submit / placeholder links only
├── assets/images/
│   ├── facebook-logo.svg
│   ├── favicon.svg
│   ├── meta-logo.svg
│   └── hero.svg         # illustration (SVG recreation)
└── README.md
```

## Responsive breakpoints

| Range      | Layout                                              |
|------------|-----------------------------------------------------|
| 320px+     | Single column: logo, login form, footer             |
| 768px+     | Larger fields/buttons, more spacing                 |
| 1024px+    | Two columns: logo + headline + illustration | form  |
| 1440px+    | Reference desktop proportions                       |

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

## Push to GitHub

```bash
cd facebook-login-clone
git init
git add .
git commit -m "Add Facebook login page design exercise"
git branch -M main
git remote add origin https://github.com/<your-username>/facebook-login-clone.git
git push -u origin main
```
