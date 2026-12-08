// function to make sure text is readable on different colored backgrounds 
// example: a yellow background needs black text, while a dark blue background would need white text

export function getContrastTextColor(hexColor = '#7474ee') {
  const hex = hexColor.replace('#', '')
  if (hex.length !== 6) return '#ffffff'

  const r = parseInt(hex.slice(0, 2), 16)
  const g = parseInt(hex.slice(2, 4), 16)
  const b = parseInt(hex.slice(4, 6), 16)

  // Perceived brightness (0 = black, 255 = white)
  const brightness = (r * 299 + g * 587 + b * 114) / 1000
  return brightness > 155 ? '#000000' : '#ffffff'
}