export const validateAddress = (form) => {
  let err = {};

  // Full Name
  if (!form.fullName.trim()) {
    err.fullName = 'Full name is required';
  } else if (form.fullName.trim().length < 3) {
    err.fullName = 'Name must be at least 3 characters';
  }

  // Phone
  if (!form.phone.trim()) {
    err.phone = 'Phone number is required';
  } else if (!/^[6-9]\d{9}$/.test(form.phone)) {
    err.phone = 'Enter valid Indian mobile number';
  }

  // Pincode
  if (!form.pincode.trim()) {
    err.pincode = 'Pincode is required';
  } else if (!/^[1-9][0-9]{5}$/.test(form.pincode)) {
    err.pincode = 'Enter valid 6-digit pincode';
  }

  // City
  if (!form.city.trim()) {
    err.city = 'City is required';
  } else if (form.city.length < 2) {
    err.city = 'City name too short';
  }

  // State
  if (!form.state.trim()) {
    err.state = 'State is required';
  }

  // Address
  if (!form.fullAddress.trim()) {
    err.fullAddress = 'Address is required';
  } else if (form.fullAddress.length < 10) {
    err.fullAddress = 'Enter complete address (min 10 chars)';
  }

  return err;
};