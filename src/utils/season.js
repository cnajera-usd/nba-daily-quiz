import { getTodayPacific } from './pacificDate'


export function isHolidaySeason() {
    const today = getTodayPacific().split('-')
    const month = Number(today[1])
    const day = Number(today[2])
    if (month === 12) {
        return true
    } else if (month === 1 && day <= 5) {
        return true
    } else if (month === 11 && day >=30) {
        return true
    } else {
        return false
    }
}

const OPT_OUT_KEY = 'holiday-theme'

export function isHolidayThemeEnabled() {
  return localStorage.getItem(OPT_OUT_KEY) !== 'off'
}

export function setHolidayTheme(on) {
  if (on) {
    localStorage.removeItem(OPT_OUT_KEY)
    document.documentElement.dataset.season = 'holiday'
  } else {
    localStorage.setItem(OPT_OUT_KEY, 'off')
    delete document.documentElement.dataset.season
  }
}

// Called once at startup
export function applySeason() {
  if (isHolidaySeason() && isHolidayThemeEnabled()) {
    document.documentElement.dataset.season = 'holiday'
  }
}