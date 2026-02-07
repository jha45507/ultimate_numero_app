
// import RNFS from 'react-native-fs';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const DOWNLOAD_DIR = `${RNFS.DocumentDirectoryPath}/videos`;
// const STORAGE_KEY = 'DOWNLOADED_VIDEOS';

// export const downloadVideo = async (video) => {
//   try {
//     // Ensure directory exists
//     const dirExists = await RNFS.exists(DOWNLOAD_DIR);
//     if (!dirExists) {
//       await RNFS.mkdir(DOWNLOAD_DIR);
//     }

//     const filePath = `${DOWNLOAD_DIR}/${video._id}.m4v`;

//     // ⛔ Prevent duplicate download
//     const alreadyExists = await RNFS.exists(filePath);
//     if (alreadyExists) {
//       return filePath;
//     }

//     // 🔥 REAL dynamic m4v URL
//     const fromUrl = `${video.videoUrl || `${video.s3BasePath}/video.m4v`}`;

//     console.log('⬇️ Downloading:', fromUrl);

//     await RNFS.downloadFile({
//       fromUrl,
//       toFile: filePath,
//     }).promise;

//     // Save metadata
//     const stored = await AsyncStorage.getItem(STORAGE_KEY);
//     const parsed = stored ? JSON.parse(stored) : [];

//     const updated = [
//       ...parsed.filter(v => v._id !== video._id),
//       {
//         ...video,
//         localPath: filePath,
//         downloadedAt: Date.now(),
//       },
//     ];

//     await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

//     return filePath;
//   } catch (e) {
//     console.log('❌ Download error:', e);
//     throw e;
//   }
// };

// export const getDownloadedVideos = async () => {
//   const data = await AsyncStorage.getItem(STORAGE_KEY);
//   return data ? JSON.parse(data) : [];
// };
