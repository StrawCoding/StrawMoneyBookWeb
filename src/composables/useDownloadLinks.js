const isValidDownloadUrl = (value) => typeof value === 'string' && value.trim() !== '' && value.trim() !== '#'
const pickFirstValidUrl = (...candidates) => candidates.find(isValidDownloadUrl) || '#'

const androidUrl = pickFirstValidUrl(
  import.meta.env.VITE_ANDROID_URL,
  import.meta.env.VITE_APK_URL,
  'https://play.google.com/store/apps/details?id=com.strawcoding.strawmoneybook',
)
const iosUrl = pickFirstValidUrl(import.meta.env.VITE_IOS_URL)

const hasAndroidDownload = isValidDownloadUrl(androidUrl)
const hasIosDownload = isValidDownloadUrl(iosUrl)

export function useDownloadLinks() {
  return { androidUrl, iosUrl, hasAndroidDownload, hasIosDownload }
}
