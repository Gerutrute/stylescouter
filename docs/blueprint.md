# **App Name**: Style Scouter

## Core Features:

- Image Upload and Resize: Allow users to upload a fashion photo and resize it to a maximum width of 1024px before sending it to the server.
- AI Outfit Analysis: Use the OpenAI GPT-4o Vision API, with a tool to analyze the uploaded image in the style of Miranda Priestly from 'The Devil Wears Prada', providing sarcastic and witty feedback based on provided metrics, dynamic data, and safety policies to determine a score, user class, and system log.
- Analysis Animation: Display a scanning animation with rolling text during the image analysis process, providing feedback to the user.
- Score and Class Display: Render the results based on the AI's response, including total score, user class, and system log, with different themes (Neon Green, Yellow/Orange, Red) based on the outcome.
- Radar Chart Visualization: Display a hexagonal radar chart using Recharts to visualize the 6 Viral Metrics provided by the AI analysis.
- Safety Policy Enforcement: Implement strict safety policies to detect and handle inappropriate content, such as images of minors or NSFW content, and provide appropriate warnings.
- Language Switching: Enable users to switch between English and Korean languages, with all content dynamically updating to the selected language.

## Style Guidelines:

- Background: Deep Black (#0A0A0A) to create a dark, immersive environment.
- Primary: Neon Green (#39FF14) for highlights and key elements to emphasize the cyberpunk aesthetic.
- Accent: Error Red (#FF0039) to indicate warnings or errors.
- Font: 'Source Code Pro', a monospace font (monospace) for a terminal/coding feel.
- Centralized layout with a large upload button on the main screen, and a rectangular card format for the result display.
- Use Framer Motion to create smooth transitions and engaging animations, such as the scanning progress bar and rolling numbers effect for the score.