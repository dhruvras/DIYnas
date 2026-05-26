# 📦 Personal NAS Server & Mobile Client

A lightweight, self-hosted Network Attached Storage (NAS) system designed for personal use. This project allows you to seamlessly back up, manage, and view your files (Photos, Videos, and Documents) from your mobile device directly to your own server.

## ✨ Features

- **Mobile First Frontend**: A premium, easy-to-use mobile application built with React Native and Expo Router.
- **Categorized Storage**: Automatically sorts your uploads into Photos, Videos, and Documents for clean organization.
- **Multi-File Uploads**: Select and batch-upload multiple files from your mobile device simultaneously with live progress tracking.
- **Remote Access capability**: Easily integrates with Cloudflare Tunnels to access your NAS securely from anywhere in the world without exposing your local network.
- **Fast Express Backend**: A lightweight Node.js/Express server using `multer` to handle multipart file streaming effortlessly.

## 🛠️ Tech Stack

**Frontend (Mobile App)**
- [React Native](https://reactnative.dev/) / [Expo](https://expo.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/) (File-based navigation)
- Expo Document Picker & Vector Icons

**Backend (Server)**
- [Node.js](https://nodejs.org/) & [Express.js](https://expressjs.com/)
- `multer` (File upload handling)
- `cors` & `body-parser`

## 🚀 Getting Started

### Prerequisites
- Node.js installed on both your server machine and development environment.
- Expo CLI for running the mobile application.

### 1. Starting the Backend Server
```bash
cd backend
npm install
npm start # or node src/app.js (depending on your package.json scripts)
```
The server will run locally and create a `storage/` directory with subfolders for `photos`, `videos`, and `docs`.

### 2. Setting up the Mobile App
Open `frontend/dhrurastNAS/app/config.ts` and set your `API_BASE_URL` to your backend's address (e.g., your local IP address or Cloudflare Tunnel URL).

```typescript
export const API_BASE_URL = "http://YOUR_SERVER_IP:3000/dhrurast";
```

```bash
cd frontend/dhrurastNAS
npm install
npx expo start
```
Scan the QR code with the Expo Go app on your phone to launch the client.

## 📂 Folder Structure

- `/backend`: The Express server and storage handlers.
- `/frontend/dhrurastNAS`: The React Native Expo application.
  - `/app`: Contains all the screens and routing logic (Upload Dashboard, Photos, Videos, Docs).
  - `/components`: Reusable UI components.

## 📝 License
This project is for personal use.
