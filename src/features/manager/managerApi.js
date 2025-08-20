import { FunctionSquareIcon } from "lucide-react";

export async function AddProfile(profile) {
  const response = await fetch('/manager/addProfile', {
    method: 'POST',
    body: JSON.stringify(profile),
    headers: { 'content-type': 'application/json' },
  });

  const result = await response.json();
  console.log("Profile created:", result);

  // Store ID directly here
  if (result && result._id) {
    console.log("aya")
    localStorage.setItem("profileId", result._id);
  }

  return result; // return actual doc, not wrapped
}

export async function UpdateProfile(update) {
  console.log(update,"update")
  if (!update.id) throw new Error("No profile ID provided for update");

  const response = await fetch(`/manager/updateProfile/${update.id}`, {
    method: "PATCH",
    body: JSON.stringify(update),
    headers: { "Content-Type": "application/json" },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Update failed: ${errorText}`);
  }

  // ✅ Check if there's actually content before parsing JSON
  const text = await response.text();
  return text ? JSON.parse(text) : {};
}

// vendorApi.js
