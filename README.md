# Personal Website

**English** | [Türkçe](README.tr.md)

A single-page personal portfolio site built with React and Vite, available in Turkish and English.

## Features

- **Two languages (TR / EN):** The initial language follows the browser language.
- **Light / dark theme**
- **Saved preferences:** Language and theme choices are stored in `localStorage`.
- **Responsive design**

## Tech Stack

React, Vite, Tailwind CSS, shadcn, TanStack Query, Axios

## Getting Started

Requires Node.js (20.19+, 22.13+ or 24+).

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root and add your Reqres API key:

   ```
   VITE_REQRES_API_KEY=your_api_key
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

### Illustrative Data Flow Diagram

```mermaid
graph LR
A((Start)) -->B{Language?}-- EN --> C([EN Mock Data])
A --> G{Theme?}
B-- TR --> D([TR Mock Data])
C --> E[Axios] -- POST --> I([Reqres API])
I -- Response --> E --> F((App))
G -- Light/Dark --> H([Visual Change]) --> F
D --> E
```
