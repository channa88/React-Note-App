export const fetchPincodeDetails = async (pincode) => {
  if (!pincode) return null;
  try {
      const res = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
      const data = await res.json();
      if (!Array.isArray(data) || data.length === 0) return null;
      return data[0];
  } catch (err) {
      console.error('pincode fetch error', err);
      return null;
  }
};