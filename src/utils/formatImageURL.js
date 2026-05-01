

import { VITE_PUBLIC_ASSET,VITE_AWS_S3_FOLDER_PATH} from '@env';
const BASE_URL = VITE_PUBLIC_ASSET + VITE_AWS_S3_FOLDER_PATH;

export function formatProductImageURL(imagePath) {
    if (!imagePath) return null;
    return BASE_URL + '/products/' + imagePath;
}

export function formatCategoryImageURL(imagePath) {
    if (!imagePath) return null;
    return BASE_URL + '/categories/' + imagePath;
}