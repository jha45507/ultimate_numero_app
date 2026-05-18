

const standardGrid = [
    [4, 9, 2],
    [3, 5, 7],
    [8, 1, 6]
];

// Helper function to format dates as a readable list
export const sortDatesList = (dates) => {
    if (!dates || dates.length === 0) return [];

    // Create a copy of the array before sorting
    return [...dates].sort((a, b) => a - b);
};

export const getNumberByIndex = (rowIndex, colIndex) => {
    if (rowIndex < 0 || rowIndex >= standardGrid.length || colIndex < 0 || colIndex >= standardGrid[0].length) {
        return null; // Return null for out-of-bounds indices
    }
    return standardGrid[rowIndex][colIndex];
}

// Helper function to find numero data by number
export const findNumeroDataByNumber = (numeroDataArray, number) => {
    return numeroDataArray.find(item => item.number === number);
}

//Create a function to get the month name from number like 1 = January, 2 = February, etc.
export const getMonthName = (monthNumber) => {
    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    return monthNames[monthNumber - 1] || "";
};


//Function to generate the number to the range.
export const generateNumberRange = (numberArray, limit) => {

    if (!Array.isArray(numberArray) || numberArray.length === 0) return [];

    const numbers = [];

    limit = limit || 31; // Default limit to 31 if not provided
    if (limit < 1 || limit > 31) {
        throw new Error("Limit must be between 1 and 31");
    }

    // Loop through the lucky numbers and add 9 to each number until it is less than 31
    for (let i = 0; i < numberArray.length; i++) {
        let number = numberArray[i];
        while (number <= limit) {
            numbers.push(number);
            number += 9;
        }
    }


    numbers.sort((a, b) => a - b)


    // Return the unique numbers as an array
    if (numbers.length === 0) {
        return []; // Return empty array if no valid numbers
    }


    return Array.from(new Set(numbers));
}

export const findAddedLetters = (mainName, newName) => {
    console.log("mainName", mainName);
    console.log("newName", newName);
    // Split the original name and new name into parts (by whitespace).
    const mainParts = mainName.trim().split(/\s+/);
    const newParts = newName.trim().split(/\s+/);

    // Determine which parts exist (first, middle, last) based on mainName.
    let partNames = [];
    if (mainParts.length === 1) {
        partNames = ['first'];
    } else if (mainParts.length === 2) {
        partNames = ['first', 'last'];
    } else if (mainParts.length === 3) {
        partNames = ['first', 'middle', 'last'];
    } else {
        // If more than 3 parts, we consider only first, middle, and last.
        partNames = ['first', 'middle', 'last'];
    }

    // Prepare containers to hold added characters for each part.
    const added = {
        first: [],
        middle: [],
        last: []
    };

    // Compare each part of mainName with the corresponding part of newName.
    for (let index = 0; index < partNames.length; index++) {
        const partLabel = partNames[index];               // e.g., 'first', 'middle', or 'last'
        const originalPart = mainParts[index] || '';      // Get the part from mainName (if missing, use empty)
        const newPart = newParts[index] || '';            // Get the part from newName

        let i = 0; // Pointer for originalPart characters
        let j = 0; // Pointer for newPart characters

        // Compare characters while both strings have characters left.
        while (i < originalPart.length && j < newPart.length) {
            const charMain = originalPart[i].toLowerCase();
            const charNew = newPart[j].toLowerCase();

            if (charMain === charNew) {
                // Characters match (ignoring case): advance both pointers.
                i++;
                j++;
            } else {
                // Characters do not match: record this newPart character as added.
                added[partLabel].push(newPart[j]);
                j++; // Only advance the newName pointer.
            }
        }

        // If newPart still has leftover characters after originalPart is done,
        // all those characters are also considered added.
        while (j < newPart.length) {
            added[partLabel].push(newPart[j]);
            j++;
        }
    }

    // Build the result object, including only non-empty arrays.
    const result = {};
    for (const part of ['first', 'middle', 'last']) {
        if (added[part].length > 0) {
            result[part] = added[part];
        }
    }

    return result;
}


export const formatNameByPart = (fullName, partNumber = 3) => {
    if (typeof fullName !== 'string' || !fullName.trim()) return '';
    const parts = fullName.trim().split(/\s+/);

    // Helper to capitalize first letter
    const capitalize = str => str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();

    if (partNumber === 1) {
        return parts[0] ? capitalize(parts[0]) : '';
    } else if (partNumber === 2) {
        if (parts.length === 1) {
            return capitalize(parts[0]);
        }
        const first = parts[0] ? capitalize(parts[0]) : '';
        const last = parts[parts.length - 1] ? capitalize(parts[parts.length - 1]) : '';
        return [first, last].filter(Boolean).join(' ');
    } else if (partNumber >= 3) {
        let name = '';

        for (let i = 0; i < parts.length; i++) {
            const capsName = capitalize(parts[i]) + ' ';
            name += capsName;
        }
        return name.trim();
    }

    // Add more cases if needed
    return '';
};

export const formatOddEvenNumbers = (numbers) => {
    const oddNumbers = numbers.filter(num => num % 2 !== 0);
    const evenNumbers = numbers.filter(num => num % 2 === 0);
    return [...oddNumbers, ...evenNumbers];
}

// // Example usage:
// console.log(findAddedLetters("Mohd Azkar", "moohd Azkarr"));
// // Expected output: { first: ['o'], last: ['r'] }