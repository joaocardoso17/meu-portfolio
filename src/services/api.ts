export async function fetchJson<T>(input: RequestInfo | URL, init?: RequestInit): Promise<T> {
  const response = await fetch(input, init);

  if (!response.ok) {
    const requestUrl =
      typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    throw new Error(
      `Falha ao buscar dados de ${requestUrl}: ${response.status} ${response.statusText}`,
    );
  }

  return response.json() as Promise<T>;
}
