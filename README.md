# Resume Tailor

Resume Tailor is a web application that helps software engineering students tailor their resume bullets to specific job descriptions. Using Cohere's AI, it generates two improved versions of your resume bullet and a short summary line that you can add to the top of your resume.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **AI**: Cohere Chat API (command-a-03-2025)
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Cohere API key (get one at [cohere.com](https://cohere.com))

### Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   Create a `.env.local` file in the root directory:
   ```env
   COHERE_API_KEY=your_cohere_api_key_here
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Deployment to Vercel

1. **Push your code to GitHub**

2. **Import your repository in Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository

3. **Add environment variable:**
   - In the Vercel project settings, go to "Environment Variables"
   - Add `COHERE_API_KEY` with your Cohere API key value

4. **Deploy:**
   - Vercel will automatically deploy your application
   - Your app will be live at `your-project.vercel.app`

## Project Structure

```
resumetailor/
├── app/
│   ├── api/
│   │   └── improve-bullet/
│   │       └── route.ts          # API endpoint for improving bullets
│   ├── globals.css                # Tailwind CSS imports
│   ├── layout.tsx                 # Root layout component
│   └── page.tsx                   # Main page with form and results
├── components/
│   └── ResultCard.tsx             # Component for displaying results
├── lib/
│   └── cohere.ts                  # Cohere API client helper
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## How It Works

1. User pastes a job description and their current resume bullet
2. The frontend sends a POST request to `/api/improve-bullet`
3. The API route validates input and calls the Cohere Chat API
4. Cohere generates two improved bullet versions and a summary line
5. Results are displayed with copy-to-clipboard functionality

## License

MIT

