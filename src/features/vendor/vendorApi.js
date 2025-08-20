export async function AddVendor(vendor) {
  const response = await fetch('/vendor/create', {
    method: 'POST',
    body: JSON.stringify(vendor),
    headers: { 'content-type': 'application/json' },
  });

  const result = await response.json();
  console.log("vendor created:", result);

  

  return result; // return actual doc, not wrapped
}


export async function makeChangeVendorStatus(influencerId, vendorId) {
    console.log(influencerId,vendorId)
  const response = await fetch(`/vendor/make-change/${influencerId}/${vendorId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`Failed to make change: ${response.statusText}`);
  }

  return await response.json();
}

// vendorService.js
export const toggleVendorProduct = async ({ profileId, vendorId,productId }) => {
  console.log(productId,profileId)
  // http://localhost:8080/vendor/product
  const res = await fetch(`/vendor/product`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ profileId, productId,vendorId }),
  });

  if (!res.ok) {
    throw new Error("Failed to update product");
  }

  return await res.json();
};
