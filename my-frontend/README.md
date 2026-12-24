# Interactive Calendar Web Application

A responsive monthly calendar web application built with **React**, **TypeScript**, and **CSS**. Users can view the current month with automatic day-of-week alignment, highlight the current date, and create custom color-coded events on any day.

> **Project Status:** Frontend MVP complete using local React state. Backend REST API integration is currently in development.

## Features

* **Dynamic Monthly Grid:** Automatically calculates the starting weekday offset and total days in the current month using JavaScript `Date` objects.
* **Today Highlighting:** Visually distinguishes the current day within the monthly calendar grid.
* **Custom Event Creation:** Clicking any date opens a side panel (`EventForm`) where users can enter an event title, validate empty inputs, and choose a custom badge color.
* **Accessible Contrast:** Automatically switches event badge text between black and white based on the selected background color.

## Tech Stack

* **Frontend:** React, TypeScript, HTML5, CSS3
* **Build Tool:** Vite

## Getting Started

To run this project locally:

```bash
# Clone the repository
git clone https://github.com/ayahmari1033-commits/Calendar.git

# Navigate to the frontend directory
cd Calendar/my-frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

## Planned Features

* **ASP.NET Core Web API:** Persist calendar events to a database so events remain saved across page refreshes.
* **Edit & Delete Events:** Allow users to update or remove existing events from a selected day.
* **Month Navigation:** Add controls to browse previous and upcoming months.
