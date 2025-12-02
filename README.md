# Style Scouter - AI Fashion Analysis App

This is a Next.js application that uses Google's Gemini AI to analyze the style of an outfit from an uploaded image. It provides a score and witty, sarcastic feedback in the style of Miranda Priestly from "The Devil Wears Prada".

## Tech Stack

- **Framework**: Next.js (App Router)
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS
- **AI/Generative**: Google Genkit with Gemini
- **Language**: TypeScript

## Getting Started

Follow these instructions to set up and run the project on your local machine.

### 1. Prerequisites

- Node.js (v18 or later recommended)
- npm or yarn

### 2. Get the Gemini API Key

This project requires a Gemini API key to use the generative AI features.

1.  Go to [Google AI Studio](https://aistudio.google.com/app/apikey).
2.  Click on "**Create API key**".
3.  Copy the generated API key.

### 3. Project Setup

1.  **Clone the repository or unzip the provided source code.**

2.  **Navigate to the project directory:**
    ```bash
    cd path/to/your/project
    ```

3.  **Create an environment file:**
    Create a new file named `.env` in the root of the project.

4.  **Add the API key to the environment file:**
    Open the `.env` file and add your Gemini API key like this:

    ```
    GEMINI_API_KEY=YOUR_API_KEY_HERE
    ```
    Replace `YOUR_API_KEY_HERE` with the key you obtained from Google AI Studio.

5.  **Install dependencies:**
    ```bash
    npm install
    ```
    or if you use yarn:
    ```bash
    yarn install
    ```

### 4. Running the Development Server

The project requires two development servers to run concurrently: one for the Next.js frontend and one for the Genkit AI flows.

1.  **Start the Genkit development server:**
    Open a terminal and run:
    ```bash
    npm run genkit:dev
    ```
    This will start the Genkit development UI, typically on `http://localhost:4000`.

2.  **Start the Next.js development server:**
    Open a *second* terminal and run:
    ```bash
    npm run dev
    ```
    This will start the Next.js application, typically on `http://localhost:9002`.

3.  **Open the app:**
    Open your browser and navigate to `http://localhost:9002`. You should now be able to use the application.

## Project Structure

- `src/app/`: Contains the main application pages and routing (Next.js App Router).
- `src/ai/`: Contains all Genkit-related code.
  - `src/ai/flows/`: Defines the AI workflows (e.g., `analyze-outfit-style.ts`).
  - `src/ai/genkit.ts`: Configures the Genkit instance and AI model.
- `src/components/`: Contains reusable React components.
  - `src/components/ui/`: Contains shadcn/ui components.
- `src/contexts/`: Contains React context providers (e.g., for language).
- `src/hooks/`: Contains custom React hooks.
- `src/lib/`: Contains utility functions and localization files.
  - `src/lib/locales/`: JSON files for internationalization (i18n).
- `public/`: Static assets.

## How It Works

1.  The user uploads an image on the client-side (`src/app/client-page.tsx`).
2.  The image is resized and converted to a Data URI.
3.  A Server Action (`src/app/actions.ts`) is called with the image data.
4.  The Server Action first calls the `enforceContentSafety` flow (`src/ai/flows/enforce-content-safety.ts`) to check for inappropriate content.
5.  If the image is safe, the action then calls the `analyzeOutfitStyle` flow (`src/ai/flows/analyze-outfit-style.ts`).
6.  This flow sends the image and a carefully crafted prompt to the Gemini AI model. The prompt instructs the AI to act like Miranda Priestly.
7.  The AI returns a JSON object containing the score, user class, system log, and viral metrics.
8.  The Server Action returns the result to the client, which then displays it on the results screen.
