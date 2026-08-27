/**
 * PIN Code / Zip Code Auto-Fill Utility for Veltrix Platform
 * Fetches City, State, District, and Country details automatically.
 */

export const fetchAddressByPincode = async (pincode) => {
  if (!pincode) return null;

  const cleanPin = String(pincode).trim().replace(/\s/g, "");

  // Require at least 6 digits for Indian postal codes
  if (cleanPin.length !== 6 || !/^\d{6}$/.test(cleanPin)) {
    return null;
  }

  try {
    // Primary API: Indian Government Postal API (api.postalpincode.in)
    const response = await fetch(`https://api.postalpincode.in/pincode/${cleanPin}`);
    const data = await response.json();

    if (Array.isArray(data) && data[0]?.Status === "Success" && data[0]?.PostOffice?.length > 0) {
      const postOffice = data[0].PostOffice[0];
      
      // Determine City name (District / Region / Circle)
      const city = postOffice.District || postOffice.Circle || postOffice.Region || postOffice.Name || "";
      const state = postOffice.State || "";
      const country = postOffice.Country || "India";
      const areaName = postOffice.Name || "";

      return {
        success: true,
        city,
        state,
        country,
        areaName,
        district: postOffice.District || "",
      };
    }
  } catch (err) {
    console.warn("Primary pincode API error, trying fallback...", err);
  }

  // Fallback API: Zippopotam.us
  try {
    const res = await fetch(`https://api.zippopotam.us/IN/${cleanPin}`);
    if (res.ok) {
      const data = await res.json();
      if (data && data.places && data.places.length > 0) {
        const place = data.places[0];
        return {
          success: true,
          city: place["place name"] || "",
          state: place["state"] || "",
          country: data["country"] || "India",
          areaName: place["place name"] || "",
          district: place["place name"] || "",
        };
      }
    }
  } catch (err) {
    console.error("Fallback pincode lookup error:", err);
  }

  return null;
};
