import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  profileCompletionPercentage: 0,
};

export const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    updateProfileCompletionPercentage: (state, action) => {
      state.profileCompletionPercentage = action.payload;
    },
  },
});

export const { updateProfileCompletionPercentage } = profileSlice.actions;

// Helper function to calculate profile completion percentage
// This is exported so it can be used in other components
export const calculateCompletionPercentage = (user) => {
  if (!user) return 0;
  
  const userFields = ['fullName', 'phone', 'email'];
  // const optionalFields = [
  //   'placeOfBirth', 'adharNumber', 'passportNumber', 
  //   'houseNumber', 'housingStatus', 'spouseName', 'spouseDOB', 'dateOfMarriage'
  // ];
  const userDetailsFields = ['dob', 'gender'];
  
  let completedFields = 0;
  
  userFields.forEach(field => {
    if (user[field]) completedFields++;
  });
  
  userDetailsFields.forEach(field => {
    if (user?.userDetails[field]) completedFields++;
  });
  


  const totalRequired = userFields.length + userDetailsFields.length;
  const totalCompleted = completedFields;
  const totalPercentage = (totalCompleted / totalRequired) * 100;
  
  return totalPercentage;
};

export default profileSlice.reducer;