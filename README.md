# Ahlan Telecom, a responsive self-service portal demo

A fictional telecom self-service portal built as a portfolio live demo. The brand, people, numbers, offers and prices are fictional. Nothing reaches a real telecom account, and this project is not affiliated with any real telecom operator.

Expected live demo: https://AhmeddSamii21.github.io/ahlan-telecom-demo/

## Features

- Responsive layout with mobile bottom navigation and a desktop sidebar
- Multiple demo lines with account switching
- Recharge flow and balance visibility toggle
- Offers with activation
- Usage details and plan management
- Payments history
- Rewards with redemption
- Notifications
- Shop and cart
- Utilities bills
- Entertainment subscriptions
- Support chat
- Search
- Dark mode
- Demo reset

## Tech

React, Vite and plain CSS. There is no backend: state is kept in memory, and only the theme preference is stored in localStorage.

## Run locally

```sh
npm install
npm run dev
npm run build
```

## Deployment

The GitHub Actions workflow builds and publishes the site to GitHub Pages. In the repository settings, set Pages > Source to "GitHub Actions".

Author: Ahmed Samy
