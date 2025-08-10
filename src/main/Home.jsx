import React, { useState } from "react";
import Header from "../components/Header";
import BASE_URL from "../Configure";

function RegistrationForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    dob: "",
    age: "",
    fatherName: "",
    motherName: "",
    flatNo: "",
    streetName: "",
    landmark: "",
    state: "",
    district: "",
    pincode: "",
    isChallenged: "",
    disabilityType: "",
    userPhoto: null,
    irisImage: null,
    fingerprint: null,
  });

  const stateDistrictMap = {
  "Andaman and Nicobar Islands": ["Port Blair"],
  "Andhra Pradesh": ["Anantapur", "Chittoor", "East Godavari", "Guntur"],
  "Arunachal Pradesh": ["Tawang", "Itanagar", "Ziro", "Pasighat"],
  "Assam": ["Guwahati", "Dibrugarh", "Silchar", "Jorhat"],
  "Bihar": ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur"],
  "Chhattisgarh": ["Raipur", "Bilaspur", "Durg", "Korba"],
  "Goa": ["North Goa", "South Goa"],
  "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot"],
  "Haryana": ["Gurgaon", "Faridabad", "Panipat", "Ambala"],
  "Himachal Pradesh": ["Shimla", "Kullu", "Manali", "Dharamshala"],
  "Jharkhand": ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro"],
  "Karnataka": ["Bangalore", "Mysore", "Hubli", "Mangalore"],
  "Kerala": ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur"],
  "Madhya Pradesh": ["Bhopal", "Indore", "Jabalpur", "Gwalior"],
  "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik"],
  "Manipur": ["Imphal", "Thoubal", "Bishnupur", "Churachandpur"],
  "Meghalaya": ["Shillong", "Tura", "Nongstoin", "Jowai"],
  "Mizoram": ["Aizawl", "Lunglei", "Champhai", "Serchhip"],
  "Nagaland": ["Kohima", "Dimapur", "Mokokchung", "Tuensang"],
  "Odisha": ["Bhubaneswar", "Cuttack", "Puri", "Rourkela"],
  "Punjab": ["Ludhiana", "Amritsar", "Jalandhar", "Patiala"],
  "Rajasthan": ["Jaipur", "Jodhpur", "Udaipur", "Ajmer"],
  "Sikkim": ["Gangtok", "Namchi", "Mangan", "Gyalshing"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli"],
  "Telangana": ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar"],
  "Tripura": ["Agartala", "Dharmanagar", "Udaipur", "Kailasahar"],
  "Uttar Pradesh": ["Lucknow", "Kanpur", "Varanasi", "Agra"],
  "Uttarakhand": ["Dehradun", "Haridwar", "Nainital", "Haldwani"],
  "West Bengal": ["Kolkata", "Howrah", "Durgapur", "Siliguri"],
  "Andaman and Nicobar Islands": ["Port Blair"],
  "Chandigarh": ["Chandigarh"],
  "Dadra and Nagar Haveli and Daman and Diu": ["Daman", "Diu", "Silvassa"],
  "Delhi": ["New Delhi", "North Delhi", "South Delhi", "East Delhi"],
  "Jammu and Kashmir": ["Srinagar", "Jammu", "Anantnag", "Baramulla"],
  "Ladakh": ["Leh", "Kargil"],
  "Lakshadweep": ["Kavaratti"],
  "Puducherry": ["Puducherry", "Karaikal", "Mahe", "Yanam"]
};

const states = Object.keys(stateDistrictMap);
const districts = formData.state ? stateDistrictMap[formData.state] : [];


  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "file" ? files[0] : value,
    }));
  };

  const uploadImageToCloudinary = async (file) => {
  const cloudName = "dyxjhpngk";
  const uploadPreset = "iVOTE360";

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);

  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/upload`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Image upload failed");
  }

  const data = await response.json();
  return data.secure_url; // this is the image URL
};


  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    // 1. Upload images to Cloudinary
    const userPhotoUrl = await uploadImageToCloudinary(formData.userPhoto);
    const irisImageUrl = await uploadImageToCloudinary(formData.irisImage);
    const fingerprintUrl = await uploadImageToCloudinary(formData.fingerprint);

    // 2. Prepare final data with image URLs
    const finalData = {
      ...formData,
      userPhoto: userPhotoUrl,
      irisImage: irisImageUrl,
      fingerprint: fingerprintUrl,
    };

    // 3. Send data to backend
    const response = await fetch(`${BASE_URL}/Register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(finalData),
    });

    const result = await response.json();

    if (response.ok) {
      alert("Registration successful!");
      console.log("Backend Response:", result);
    } else {
      console.error("Server Error:", result);
      alert("Something went wrong. Please try again.");
    }
  } catch (error) {
    console.error("Error submitting form:", error);
    alert("Failed to register. Please try again.");
  }
};


  return (
    <div>
      <Header/>
    <div style={formWrapperStyle}>
      <h2 style={headingStyle}>User Registration Form</h2>
      <form onSubmit={handleSubmit} style={formStyle}>
        {/* USER DETAILS */}
        <fieldset style={fieldsetStyle}>
          <legend style={legendStyle}>User Details</legend>
          <div style={inputGroup}>
            <input type="text" name="fullName" placeholder="Full Name" onChange={handleChange} style={inputStyle} required />
            <input type="date" name="dob" onChange={handleChange} style={inputStyle} required />
            <input type="number" name="age" placeholder="Age" onChange={handleChange} style={inputStyle} required />
          </div>
          <div style={inputGroup}>
            <input type="text" name="fatherName" placeholder="Father's Name" onChange={handleChange} style={inputStyle} required />
            <input type="text" name="motherName" placeholder="Mother's Name" onChange={handleChange} style={inputStyle} required />
          </div>
        </fieldset>

        {/* ADDRESS DETAILS */}
        <fieldset style={fieldsetStyle}>
          <legend style={legendStyle}>Address Details</legend>
          <div style={inputGroup}>
            <input type="text" name="flatNo" placeholder="Flat No" onChange={handleChange} style={inputStyle} required />
            <input type="text" name="streetName" placeholder="Street Name" onChange={handleChange} style={inputStyle} required />
            <input type="text" name="landmark" placeholder="Nearby Landmark" onChange={handleChange} style={inputStyle} required />
          </div>
          <div style={inputGroup}>
            <select name="state" onChange={handleChange} style={inputStyle} required>
              <option value="">Select State</option>
              {states.map((state, index) => (
                <option key={index} value={state}>{state}</option>
              ))}
            </select>
            <select name="district" onChange={handleChange} style={inputStyle} required>
              <option value="">Select District</option>
              {districts.map((district, index) => (
  <option key={index} value={district}>{district}</option>
))}

            </select>
            <input type="text" name="pincode" placeholder="Pincode" onChange={handleChange} style={inputStyle} required />
          </div>
        </fieldset>

        {/* BIOMETRICS */}
        <fieldset style={fieldsetStyle}>
          <legend style={legendStyle}>Biometric Uploads</legend>
          <div style={inputGroup}>
            <div style={{ flex: '1 1 250px' }}>
              <label style={labelStyle}>User Photo</label>
              <input type="file" name="userPhoto" accept="image/*" onChange={handleChange} style={inputStyle} required />
            </div>
            <div style={{ flex: '1 1 250px' }}>
              <label style={labelStyle}>Iris Image</label>
              <input type="file" name="irisImage" accept="image/*" onChange={handleChange} style={inputStyle} required />
            </div>
            <div style={{ flex: '1 1 250px' }}>
              <label style={labelStyle}>Fingerprint</label>
              <input type="file" name="fingerprint" accept="image/*" onChange={handleChange} style={inputStyle} required />
            </div>
          </div>
        </fieldset>


        {/* DISABILITY */}
        <fieldset style={fieldsetStyle}>
          <legend style={legendStyle}>Disability Information</legend>
          <div style={inputGroup}>
            <select name="isChallenged" onChange={handleChange} style={inputStyle} required>
              <option value="">Are you physically challenged?</option>
              <option value="No">No</option>
              <option value="Yes">Yes</option>
            </select>
            {formData.isChallenged === "Yes" && (
              <select name="disabilityType" onChange={handleChange} style={inputStyle} required>
                <option value="">Select type</option>
                <option value="Vision Impairment">Vision Impairment</option>
                <option value="Hearing Impairment">Hearing Impairment</option>
                <option value="Speech Impairment">Speech Impairment</option>
                <option value="Locomotor Disability - Leg">Locomotor Disability - Leg</option>
                <option value="Locomotor Disability - Hand">Locomotor Disability - Hand</option>
              </select>
            )}
          </div>
        </fieldset>

        <button type="submit" style={buttonStyle}>Submit</button>
      </form>
    </div>
    </div>
  );
}

// Styles
const headingStyle = {
  textAlign: 'center',
  marginBottom: '25px',
  color: '#4e54c8',
  fontSize: '24px',
};

const formWrapperStyle = {
  maxWidth: '900px',
  margin: '30px auto',
  padding: '30px',
  background: '#f0f2f5',
  borderRadius: '12px',
  boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
};

const formStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
};

const fieldsetStyle = {
  border: '1px solid #ccc',
  padding: '20px',
  borderRadius: '8px',
  backgroundColor: '#ffffff',
};

const legendStyle = {
  fontWeight: 'bold',
  color: '#4e54c8', // deep blue or any color of your choice
  fontSize: '18px',
  padding: '0 8px',
};


const inputGroup = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '20px',
  marginBottom: '15px',
};

const inputStyle = {
  flex: '1 1 250px',
  padding: '12px',
  fontSize: '16px',
  borderRadius: '6px',
  border: '1px solid #ccc',
  outline: 'none',
};

const buttonStyle = {
  alignSelf: 'flex-end',
  backgroundColor: '#4e54c8',
  color: '#fff',
  padding: '12px 24px',
  fontSize: '16px',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer',
  transition: 'background-color 0.3s ease',
};
const labelStyle = {
  display: 'block',
  marginBottom: '6px',
  fontWeight: '600',
  color: '#333',
};


export default RegistrationForm;
