// 개발 서버에서는 사진 추가와 삭제를 바로 반영합니다. 배포 빌드는 vite.config.ts에서 최적화합니다.
const covers = import.meta.glob<string>('./photos/main.{jpg,jpeg,png,webp,avif}', {
  eager: true, import: 'default', caseSensitive: false,
})
const photos = import.meta.glob<string>('./photos/gallery/*.{jpg,jpeg,png,webp,avif}', {
  eager: true, import: 'default', caseSensitive: false,
})
export const cover = Object.values(covers)[0]
export const gallery = Object.keys(photos)
  .sort((a, b) => a.localeCompare(b, 'ko', { numeric: true }))
  .map(key => ({ thumb: photos[key], full: photos[key] }))
