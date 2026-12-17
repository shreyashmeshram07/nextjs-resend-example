// Placeholder: replace with your real user creation (Supabase Auth, Prisma, Drizzle, etc.).
export async function createUser(input: { email: string; name: string }) {
  return { id: crypto.randomUUID(), ...input };
}
