# Setup Instructions

## Important: Create .env File

You need to manually create a `.env` file in the root directory with your MongoDB Atlas connection string.

1. Create a file named `.env` (with the dot at the beginning)
2. Add the following line (replace with your actual MongoDB Atlas URI):
   ```
   MONGO_URI="mongodb+srv://username:password@cluster.mongodb.net/database-name?retryWrites=true&w=majority"
   ```

**Important Notes:**
- No spaces around the `=` sign
- The URI must be wrapped in quotes (single or double)
- Make sure the `.env` file is in the root directory (same level as `package.json`)

## Example .env file content:
```
MONGO_URI="mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/mydatabase?retryWrites=true&w=majority"
```

