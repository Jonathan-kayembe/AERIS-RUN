export async function registerUser(input: { name: string; email: string; password: string }) {
  const response = await fetch("/api/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error || "Sign-up failed.");
  }
  return (await response.json()) as { id: string };
}
