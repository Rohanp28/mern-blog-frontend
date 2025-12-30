# Environment Setup

## Create .env file

Create a `.env` file in the `blog-frontend` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

**Note:** The `.env` file is already in `.gitignore` and will not be committed to version control.

## Production

For production deployment, update the `.env` file with your production API URL:

```env
VITE_API_URL=https://your-api-domain.com/api
```

## Important

- After creating or modifying `.env`, restart the development server: `npm run dev`
- Vite requires the `VITE_` prefix for environment variables
- Default fallback is `http://localhost:5000/api` if `.env` is not present
