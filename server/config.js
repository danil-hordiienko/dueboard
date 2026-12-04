export const apiPort = 4000

export function readDatabaseConfig(environment = process.env) {
  const uri = environment.MONGODB_URI?.trim()
  const database = environment.MONGODB_DATABASE?.trim() || 'dueboard'
  if (!uri)
    throw new Error(
      'Set MONGODB_URI in .env to your MongoDB Atlas connection string. See docs/Atlas-Setup.md.',
    )
  if (!uri.startsWith('mongodb+srv://'))
    throw new Error('MONGODB_URI must be a MongoDB Atlas mongodb+srv:// connection string.')
  if (/[<>]/.test(uri))
    throw new Error('Replace the placeholder values in MONGODB_URI before starting the server.')
  if (!/^[a-zA-Z0-9_-]{1,63}$/.test(database))
    throw new Error('MONGODB_DATABASE must contain 1–63 letters, digits, underscores or hyphens.')
  return { uri, database }
}
