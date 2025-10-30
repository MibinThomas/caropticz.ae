// src/services/contactService.js

import SERVER_URL from "./baseUrl";

export const submitContactForm = async (formData) => {
  try {
    const response = await fetch(`${SERVER_URL}/contact/submit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong");
    }

    return data;
  } catch (error) {
    console.error("Contact form error:", error);
    throw error;
  }
};
