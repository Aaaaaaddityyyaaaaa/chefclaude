const API_URL = "https://openrouter.ai/api/v1/chat/completions";

// Load token from environment variable (make sure it's set in your .env file)
const token = import.meta.env.VITE_OPENROUTER_TOKEN;

// Main function to fetch recipe based on ingredients
export async function getRecipe(ingredientsArr) {
  const prompt = `I have these ingredients: ${ingredientsArr.join(", ")}. What recipe can I make?`;

  const payload = {
    model: "mistralai/mistral-7b-instruct", // ✅ Correct model name
    messages: [
      {
        role: "system",
        content: "You're a helpful cooking assistant that suggests recipes based on ingredients.",
      },
      {
        role: "user",
        content: prompt,
      },
    ],
  };

  try {
    // Ensure token is available
    if (!token) {
      throw new Error("OpenRouter token is missing. Make sure VITE_OPENROUTER_TOKEN is set in your .env file.");
    }

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:5173", // Or your deployed domain
        "X-Title": "Recipe Web App",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API error: ${response.status} ${errorText}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (err) {
    console.error("Error fetching recipe:", err.message || err);
    throw err;
  }
}
