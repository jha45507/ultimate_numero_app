

export const getDifferenceInDays = (startDate, endDate) => {

    startDate = new Date(startDate);
    endDate = new Date(endDate);

    // Ensure endDate is always greater than startDate
    if (endDate < startDate) {
        throw new Error("End date must be greater than start date");
    }

    const millisecondsPerDay = 24 * 60 * 60 * 1000; // Number of milliseconds in a day

    // Calculate the difference in milliseconds
    const differenceInMilliseconds = endDate - startDate;

    // Convert the difference from milliseconds to days
    const differenceInDays = Math.round(differenceInMilliseconds / millisecondsPerDay);

    return differenceInDays;
};

// Example usage
//   const startDate = new Date('Fri Jul 26 2024 00:00:00 GMT+0530');
//   const endDate = new Date('Sat Jul 27 2024 00:00:00 GMT+0530');

//   const diffInDays = getDifferenceInDays(startDate, endDate);
//   console.log(diffInDays); // Output: 1

export const formatISODate = (dateString) => {
    // Convert the input string to a Date object
    const dateObj = new Date(dateString);

    // Extract the year, month, and day
    const year = dateObj.getFullYear();
    let month = dateObj.getMonth() + 1; // Months are zero-indexed, so we add 1
    let day = dateObj.getDate();

    // Add leading zeros if month or day is less than 10
    month = month < 10 ? `0${month}` : month;
    day = day < 10 ? `0${day}` : day;

    // Format the date as YYYY-MM-DD
    return `${year}-${month}-${day}`;
};

// // Example usage
// const dateStr = 'Tue Oct 22 2024 00:00:00 GMT+0530';
// console.log(formatISODate(dateStr)); // Output: 2024-10-22



export const formatDate = (date) => {

    date = new Date(date);
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-GB', options);
};

export const getShortDate = (dateInput, format = "DD MMM") => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    let date;
    if (typeof dateInput === "string") {
        date = new Date(dateInput);
    } else if (dateInput instanceof Date) {
        date = dateInput;
    } else {
        throw new Error("Invalid date input. Provide a string or Date object.");
    }

    if (isNaN(date.getTime())) {
        throw new Error("Invalid date. Please check the input format.");
    }

    const day = date.getDate();
    const month = months[date.getMonth()];

    if (format === "DD MMM") {
        return `${day} ${month}`;
    } else if (format === "MMM DD") {
        return `${month} ${day}`;
    } else {
        throw new Error("Unsupported format. Use 'DD MMM' or 'MMM DD'.");
    }
}

// Example usage:
// console.log(getShortDate("2025-01-06", "DD MMM")); // Output: "6 Jan"
// console.log(getShortDate(new Date(), "MMM DD"));   // Output: "Jan 6"


export const formatDateLong = (dateString) => {
    // Format date for display

    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
        throw new Error("Invalid date. Please check the input format.");
    }


    return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
};


export function formatTime(dateString) {
    // Create a Date object from the input string
    const date = new Date(dateString);

    // Extract hours and minutes
    let hours = date.getHours();
    const minutes = date.getMinutes();

    // Determine AM or PM
    const ampm = hours >= 12 ? 'PM' : 'AM';

    // Convert 24-hour format to 12-hour format
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'

    // Format minutes with leading zero if needed
    const formattedMinutes = minutes < 10 ? '0' + minutes : minutes;

    // Return formatted time
    return `${hours}:${formattedMinutes} ${ampm}`;
}

export const getTodayDate = () => {
    const today = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return today;
}


// // Example usage:
// console.log(convertToIST("2024-09-02T04:30:05.020+00:00")); // Output: "10:00 AM"

