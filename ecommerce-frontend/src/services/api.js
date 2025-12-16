export const API = {
  BASE: import.meta.env.VITE_API_URL,

  post: async (path, body) => {
    const response = await fetch(`${import.meta.env.VITE_API_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });

    return response.json();
  }
};
