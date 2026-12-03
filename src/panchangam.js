const WEEKDAYS = [
  { ta: 'ஞாயிறு', en: 'Sunday' },
  { ta: 'திங்கள்', en: 'Monday' },
  { ta: 'செவ்வாய்', en: 'Tuesday' },
  { ta: 'புதன்', en: 'Wednesday' },
  { ta: 'வியாழன்', en: 'Thursday' },
  { ta: 'வெள்ளி', en: 'Friday' },
  { ta: 'சனி', en: 'Saturday' },
];

const TAMIL_MONTHS = [
  { ta: 'சித்திரை', en: 'Chithirai' },
  { ta: 'வைகாசி', en: 'Vaikasi' },
  { ta: 'ஆனி', en: 'Aani' },
  { ta: 'ஆடி', en: 'Aadi' },
  { ta: 'ஆவணி', en: 'Aavani' },
  { ta: 'புரட்டாசி', en: 'Purattasi' },
  { ta: 'ஐப்பசி', en: 'Aippasi' },
  { ta: 'கார்த்திகை', en: 'Karthigai' },
  { ta: 'மார்கழி', en: 'Margazhi' },
  { ta: 'தை', en: 'Thai' },
  { ta: 'மாசி', en: 'Masi' },
  { ta: 'பங்குனி', en: 'Panguni' },
];

export const RASIS = [
  { ta: 'மேஷம்', en: 'Mesham' },
  { ta: 'ரிஷபம்', en: 'Rishabam' },
  { ta: 'மிதுனம்', en: 'Mithunam' },
  { ta: 'கடகம்', en: 'Kadagam' },
  { ta: 'சிம்மம்', en: 'Simmam' },
  { ta: 'கன்னி', en: 'Kanni' },
  { ta: 'துலாம்', en: 'Thulam' },
  { ta: 'விருச்சிகம்', en: 'Vrischikam' },
  { ta: 'தனுசு', en: 'Dhanusu' },
  { ta: 'மகரம்', en: 'Makaram' },
  { ta: 'கும்பம்', en: 'Kumbam' },
  { ta: 'மீனம்', en: 'Meenam' },
];

const TITHI_NAMES = [
  { ta: 'பிரதமை', en: 'Prathamai' },
  { ta: 'துவிதியை', en: 'Dvithiyai' },
  { ta: 'திருதியை', en: 'Tritiyai' },
  { ta: 'சதுர்த்தி', en: 'Chaturthi' },
  { ta: 'பஞ்சமி', en: 'Panchami' },
  { ta: 'சஷ்டி', en: 'Shashti' },
  { ta: 'சப்தமி', en: 'Saptami' },
  { ta: 'அஷ்டமி', en: 'Ashtami' },
  { ta: 'நவமி', en: 'Navami' },
  { ta: 'தசமி', en: 'Dasami' },
  { ta: 'ஏகாதசி', en: 'Ekadashi' },
  { ta: 'துவாதசி', en: 'Dvadashi' },
  { ta: 'திரயோதசி', en: 'Trayodashi' },
  { ta: 'சதுர்த்தசி', en: 'Chaturdashi' },
];

const NAKSHATRAS = [
  { ta: 'அசுவினி', en: 'Ashwini' },
  { ta: 'பரணி', en: 'Bharani' },
  { ta: 'கார்த்திகை', en: 'Krittika' },
  { ta: 'ரோகிணி', en: 'Rohini' },
  { ta: 'மிருகசீரிடம்', en: 'Mrigashirsha' },
  { ta: 'திருவாதிரை', en: 'Ardra' },
  { ta: 'புனர்பூசம்', en: 'Punarvasu' },
  { ta: 'பூசம்', en: 'Pushya' },
  { ta: 'ஆயில்யம்', en: 'Ashlesha' },
  { ta: 'மகம்', en: 'Magha' },
  { ta: 'பூரம்', en: 'Purva Phalguni' },
  { ta: 'உத்திரம்', en: 'Uttara Phalguni' },
  { ta: 'அஸ்தம்', en: 'Hasta' },
  { ta: 'சித்திரை', en: 'Chitra' },
  { ta: 'சுவாதி', en: 'Swati' },
  { ta: 'விசாகம்', en: 'Vishakha' },
  { ta: 'அனுஷம்', en: 'Anuradha' },
  { ta: 'கேட்டை', en: 'Jyeshtha' },
  { ta: 'மூலம்', en: 'Mula' },
  { ta: 'பூராடம்', en: 'Purva Ashadha' },
  { ta: 'உத்திராடம்', en: 'Uttara Ashadha' },
  { ta: 'திருவோணம்', en: 'Shravana' },
  { ta: 'அவிட்டம்', en: 'Dhanishta' },
  { ta: 'சதயம்', en: 'Shatabhisha' },
  { ta: 'பூரட்டாதி', en: 'Purva Bhadrapada' },
  { ta: 'உத்திரட்டாதி', en: 'Uttara Bhadrapada' },
  { ta: 'ரேவதி', en: 'Revati' },
];

const YOGAS = [
  { ta: 'விஷ்கம்பம்', en: 'Vishkambam' },
  { ta: 'ப்ரீதி', en: 'Preeti' },
  { ta: 'ஆயுஷ்மான்', en: 'Ayushman' },
  { ta: 'சௌபாக்யம்', en: 'Saubhagya' },
  { ta: 'சோபனம்', en: 'Shobhana' },
  { ta: 'அதிகண்டம்', en: 'Atiganda' },
  { ta: 'சுகர்மா', en: 'Sukarma' },
  { ta: 'திருதி', en: 'Dhriti' },
  { ta: 'ஷூலம்', en: 'Shoola' },
  { ta: 'கண்டம்', en: 'Ganda' },
  { ta: 'விருத்தி', en: 'Vriddhi' },
  { ta: 'திருவம்', en: 'Dhruva' },
  { ta: 'வியாகதம்', en: 'Vyaghata' },
  { ta: 'ஹர்ஷணம்', en: 'Harshana' },
  { ta: 'வஜ்ரம்', en: 'Vajra' },
  { ta: 'சித்தி', en: 'Siddhi' },
  { ta: 'வியதீபாதம்', en: 'Vyatipata' },
  { ta: 'வரியான்', en: 'Variyan' },
  { ta: 'பரிகம்', en: 'Parigha' },
  { ta: 'சிவம்', en: 'Shiva' },
  { ta: 'சித்தம்', en: 'Siddha' },
  { ta: 'சாத்தியம்', en: 'Sadhya' },
  { ta: 'சுபம்', en: 'Shubha' },
  { ta: 'சுக்லம்', en: 'Shukla' },
  { ta: 'பிரம்மம்', en: 'Brahma' },
  { ta: 'ஐந்திரம்', en: 'Indra' },
  { ta: 'வைதிருதி', en: 'Vaidhriti' },
];

const MOVABLE_KARANAS = [
  { ta: 'பவம்', en: 'Bava' },
  { ta: 'பாலவம்', en: 'Balava' },
  { ta: 'கௌலவம்', en: 'Kaulava' },
  { ta: 'தைதுலம்', en: 'Taitila' },
  { ta: 'கரஜை', en: 'Gara' },
  { ta: 'வணிஜை', en: 'Vanija' },
  { ta: 'விஷ்டி', en: 'Vishti' },
];

const PLACES = {
  chennai: { lat: 13.0827, lon: 80.2707, tz: 5.5 },
  coimbatore: { lat: 11.0168, lon: 76.9558, tz: 5.5 },
  madurai: { lat: 9.9252, lon: 78.1198, tz: 5.5 },
  trichy: { lat: 10.7905, lon: 78.7047, tz: 5.5 },
  salem: { lat: 11.6643, lon: 78.146, tz: 5.5 },
  krishnagiri: { lat: 12.5266, lon: 78.2137, tz: 5.5 },
  thanjavur: { lat: 10.787, lon: 79.1378, tz: 5.5 },
  kanchipuram: { lat: 12.8342, lon: 79.7036, tz: 5.5 },
  rameswaram: { lat: 9.288, lon: 79.3129, tz: 5.5 },
  bengaluru: { lat: 12.9716, lon: 77.5946, tz: 5.5 },
  hyderabad: { lat: 17.385, lon: 78.4867, tz: 5.5 },
  mumbai: { lat: 19.076, lon: 72.8777, tz: 5.5 },
  singapore: { lat: 1.3521, lon: 103.8198, tz: 8 },
};

const HORAI = [
  { ta: 'சூரியன்', en: 'Sun', tone: 'mid' },
  { ta: 'சுக்ரன்', en: 'Venus', tone: 'good' },
  { ta: 'புதன்', en: 'Mercury', tone: 'good' },
  { ta: 'சந்திரன்', en: 'Moon', tone: 'good' },
  { ta: 'சனி', en: 'Saturn', tone: 'hard' },
  { ta: 'குரு', en: 'Jupiter', tone: 'good' },
  { ta: 'செவ்வாய்', en: 'Mars', tone: 'hard' },
];
const FIRST_HORA = [0, 3, 6, 2, 5, 1, 4];
const TONE_LABEL = {
  good: { ta: 'சுபம்', en: 'Auspicious' },
  mid: { ta: 'சாதாரணம்', en: 'Neutral' },
  hard: { ta: 'அசுபம்', en: 'Inauspicious' },
};

const TAMIL_YEARS = [
  ['பிரபவ', 'Prabhava'], ['விபவ', 'Vibhava'], ['சுக்ல', 'Sukla'], ['பிரமோதூத', 'Pramoduta'], ['பிரசோற்பத்தி', 'Prajotpatti'],
  ['ஆங்கீரச', 'Angirasa'], ['ஸ்ரீமுக', 'Srimukha'], ['பவ', 'Bhava'], ['யுவ', 'Yuva'], ['தாது', 'Dhatu'],
  ['ஈஸ்வர', 'Isvara'], ['வெகுதானிய', 'Bahudhanya'], ['பிரமாதி', 'Pramathi'], ['விக்கிரம', 'Vikrama'], ['விஷு', 'Vishu'],
  ['சித்திரபானு', 'Chitrabhanu'], ['சுபானு', 'Subhanu'], ['தாரண', 'Tarana'], ['பார்த்திப', 'Parthiva'], ['விய', 'Vyaya'],
  ['சர்வசித்து', 'Sarvajit'], ['சர்வதாரி', 'Sarvadhari'], ['விரோதி', 'Virodhi'], ['விக்ருதி', 'Vikriti'], ['கர', 'Khara'],
  ['நந்தன', 'Nandana'], ['விஜய', 'Vijaya'], ['ஜய', 'Jaya'], ['மன்மத', 'Manmatha'], ['துன்முகி', 'Durmukhi'],
  ['ஹேவிளம்பி', 'Hevilambi'], ['விளம்பி', 'Vilambi'], ['விகாரி', 'Vikari'], ['சார்வரி', 'Sarvari'], ['பிலவ', 'Plava'],
  ['சுபகிருது', 'Subhakrit'], ['சோபகிருது', 'Sobhakrit'], ['குரோதி', 'Krodhi'], ['விசுவாவசு', 'Visvavasu'], ['பராபவ', 'Parabhava'],
  ['பிலவங்க', 'Plavanga'], ['கீலக', 'Kilaka'], ['சௌமிய', 'Saumya'], ['சாதாரண', 'Sadharana'], ['விரோதகிருது', 'Virodhikrit'],
  ['பரிதாபி', 'Paridhavi'], ['பிரமாதீச', 'Pramadisa'], ['ஆனந்த', 'Ananda'], ['ராட்சச', 'Rakshasa'], ['நள', 'Nala'],
  ['பிங்கள', 'Pingala'], ['காளயுக்தி', 'Kalayukti'], ['சித்தார்த்தி', 'Siddharthi'], ['ரௌத்திரி', 'Raudri'], ['துன்மதி', 'Durmati'],
  ['துந்துபி', 'Dundubhi'], ['ருத்ரோத்காரி', 'Rudhirodgari'], ['ரக்தாட்சி', 'Raktakshi'], ['குரோதன', 'Krodhana'], ['அட்சய', 'Akshaya'],
].map(([ta, en]) => ({ ta, en }));

const NALLA = [
  { morning: '07:45 – 08:45', morningKey: 'morning', evening: '03:15 – 04:15', eveningKey: 'afternoon' },
  { morning: '09:15 – 10:15', morningKey: 'morning', evening: '04:45 – 05:45', eveningKey: 'evening' },
  { morning: '07:45 – 08:45', morningKey: 'morning', evening: '04:45 – 05:45', eveningKey: 'evening' },
  { morning: '09:15 – 10:15', morningKey: 'morning', evening: '04:45 – 05:45', eveningKey: 'evening' },
  { morning: '10:45 – 11:45', morningKey: 'morning', evening: '12:15 – 01:15', eveningKey: 'noon' },
  { morning: '09:15 – 10:15', morningKey: 'morning', evening: '04:45 – 05:45', eveningKey: 'evening' },
  { morning: '07:45 – 08:45', morningKey: 'morning', evening: '04:45 – 05:45', eveningKey: 'evening' },
];
const GOWRI_NALLA = [
  { first: '10:45 – 11:45', firstKey: 'morning', second: '01:30 – 02:30', secondKey: 'afternoon' },
  { first: '01:45 – 02:45', firstKey: 'afternoon', second: '07:30 – 08:30', secondKey: 'evening' },
  { first: '10:45 – 11:45', firstKey: 'morning', second: '07:30 – 08:30', secondKey: 'evening' },
  { first: '10:45 – 11:45', firstKey: 'morning', second: '06:30 – 07:30', secondKey: 'evening' },
  { first: '09:15 – 10:15', firstKey: 'morning', second: '06:30 – 07:30', secondKey: 'evening' },
  { first: '12:15 – 01:15', firstKey: 'noon', second: '06:30 – 07:30', secondKey: 'evening' },
  { first: '10:45 – 11:45', firstKey: 'morning', second: '09:30 – 10:30', secondKey: 'evening' },
];
const RAHU_CLOCK = ['16:30 – 18:00', '07:30 – 09:00', '15:00 – 16:30', '12:00 – 13:30', '13:30 – 15:00', '10:30 – 12:00', '09:00 – 10:30'];
const YAMA_CLOCK = ['12:00 – 13:30', '10:30 – 12:00', '09:00 – 10:30', '07:30 – 09:00', '06:00 – 07:30', '15:00 – 16:30', '13:30 – 15:00'];
const GULIKA_CLOCK = ['15:00 – 16:30', '13:30 – 15:00', '12:00 – 13:30', '10:30 – 12:00', '09:00 – 10:30', '07:30 – 09:00', '06:00 – 07:30'];
const SOOLA = [
  { ta: 'மேற்கு', en: 'West' },
  { ta: 'கிழக்கு', en: 'East' },
  { ta: 'வடக்கு', en: 'North' },
  { ta: 'வடக்கு', en: 'North' },
  { ta: 'தெற்கு', en: 'South' },
  { ta: 'மேற்கு', en: 'West' },
  { ta: 'கிழக்கு', en: 'East' },
];

const RAHU_PART = [8, 2, 7, 5, 6, 4, 3];
const YAMA_PART = [5, 4, 3, 2, 1, 7, 6];
const GULIKA_PART = [7, 6, 5, 4, 3, 2, 1];

function norm(value) {
  return ((value % 360) + 360) % 360;
}

function julianDay(utcDate) {
  return utcDate.getTime() / 86400000 + 2440587.5;
}

function ayanamsa(jd) {
  return 23.85305556 + ((jd - 2451545.0) / 365.25) * 0.013969;
}

function sunTropical(jd) {
  const d = jd - 2451545.0;
  const g = norm(357.529 + 0.98560028 * d) * (Math.PI / 180);
  const q = norm(280.459 + 0.98564736 * d);
  return norm(q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g));
}

function moonTropical(jd) {
  const d = jd - 2451545.0;
  const L = norm(218.3164477 + 13.17639648 * d);
  const M = norm(134.9633964 + 13.06499295 * d);
  const Mp = norm(357.5291092 + 0.98560028 * d);
  const F = norm(93.272095 + 13.22935024 * d);
  const D = norm(297.8501921 + 12.19074912 * d);
  const rad = Math.PI / 180;
  return norm(
    L +
      6.288774 * Math.sin(M * rad) +
      1.274027 * Math.sin((2 * D - M) * rad) +
      0.658314 * Math.sin(2 * D * rad) +
      0.213618 * Math.sin(2 * M * rad) -
      0.185116 * Math.sin(Mp * rad) -
      0.114332 * Math.sin(2 * F * rad) +
      0.058793 * Math.sin((2 * D - 2 * M) * rad),
  );
}

function hoursToLabel(hours) {
  const total = Math.round((((hours % 24) + 24) % 24) * 60);
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function sunTimes(year, month, day, place) {
  const start = Date.UTC(year, month - 1, day);
  const dayOfYear = Math.floor((start - Date.UTC(year, 0, 0)) / 86400000);
  const decl = 0.4093 * Math.sin(((2 * Math.PI) / 365) * (dayOfYear - 81));
  const lat = (place.lat * Math.PI) / 180;
  const cosH = -Math.tan(lat) * Math.tan(decl);
  const hourAngle = Math.acos(Math.min(1, Math.max(-1, cosH)));
  const daylightHours = ((hourAngle * 180) / Math.PI / 15);
  const gamma = ((360 / 365) * (dayOfYear - 81) * Math.PI) / 180;
  const eqtime = 9.87 * Math.sin(2 * gamma) - 7.53 * Math.cos(gamma) - 1.5 * Math.sin(gamma);
  const solarNoon = 12 - place.lon / 15 - eqtime / 60 + place.tz;
  return { sunrise: solarNoon - daylightHours, sunset: solarNoon + daylightHours };
}

function covers(now, start, end) {
  return (now >= start && now < end) || (now + 24 >= start && now + 24 < end);
}

function horasFor(weekday, sunrise, sunset, nowHour) {
  const dayStep = (sunset - sunrise) / 12;
  const nightStep = (24 - (sunset - sunrise)) / 12;
  const first = FIRST_HORA[weekday];
  return Array.from({ length: 24 }, (_, index) => {
    const planet = HORAI[(first + index) % 7];
    const start = index < 12 ? sunrise + index * dayStep : sunset + (index - 12) * nightStep;
    const end = start + (index < 12 ? dayStep : nightStep);
    return {
      ...planet,
      result: TONE_LABEL[planet.tone],
      index: index + 1,
      part: index < 12 ? 'day' : 'night',
      startLabel: hoursToLabel(start),
      endLabel: hoursToLabel(end),
      current: nowHour != null && covers(nowHour, start, end),
    };
  });
}

function partRange(sunrise, sunset, part) {
  const length = (sunset - sunrise) / 8;
  const start = sunrise + (part - 1) * length;
  return `${hoursToLabel(start)} – ${hoursToLabel(start + length)}`;
}

function tamilYearName(date) {
  let year = date.getFullYear();
  if (date.getMonth() < 3 || (date.getMonth() === 3 && date.getDate() < 14)) year -= 1;
  return TAMIL_YEARS[((year - 1987) % 60 + 60) % 60];
}

function sidereal(date, cityId, hour) {
  const place = placeFor(cityId);
  const utc = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) + (hour - place.tz) * 3600000);
  const jd = julianDay(utc);
  const ayan = ayanamsa(jd);
  return { sun: norm(sunTropical(jd) - ayan), moon: norm(moonTropical(jd) - ayan) };
}

function clockFace(hour) {
  const total = Math.round((((hour % 24) + 24) % 24) * 60);
  const h24 = Math.floor(total / 60) % 24;
  const m = total % 60;
  const h12 = h24 % 12 || 12;
  const label = `${String(h12).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  const period = h24 < 12 ? { ta: 'காலை', en: 'AM' } : h24 < 16 ? { ta: 'பிற்பகல்', en: 'PM' } : h24 < 19 ? { ta: 'மாலை', en: 'PM' } : { ta: 'இரவு', en: 'PM' };
  return { label, period };
}

function ampmRange(range) {
  const [start, end] = range.split(' – ');
  const to12 = (value) => {
    const [h, m] = value.split(':').map(Number);
    const suffix = h < 12 ? 'AM' : 'PM';
    const h12 = h % 12 || 12;
    return `${String(h12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${suffix}`;
  };
  return `${to12(start)} – ${to12(end)}`;
}

function firstChange(date, cityId, indexOf) {
  let first = null;
  for (let minute = 0; minute <= 24 * 60; minute += 5) {
    const hour = minute / 60;
    const { sun, moon } = sidereal(date, cityId, hour);
    const index = indexOf(sun, moon);
    if (first == null) first = index;
    else if (index !== first) return { first, next: index, at: hour };
  }
  return { first, next: null, at: null };
}

function changeLine(current, next, at) {
  if (next == null || at == null) {
    return { ta: `${current.ta} நாள் முழுவதும்`, en: `${current.en} all day` };
  }
  const clock = clockFace(at);
  return {
    ta: `இன்று ${clock.period.ta} ${clock.label} வரை ${current.ta} பின்பு ${next.ta}`,
    en: `Until ${clock.label} ${clock.period.en} ${current.en}, then ${next.en}`,
  };
}

function rasiOfNak(index) {
  return Math.floor((index * (360 / 27)) / 30) % 12;
}

function tithiByIndex(index) {
  const shukla = index < 15;
  if (index % 15 === 14) return shukla ? { ta: 'பௌர்ணமி', en: 'Pournami' } : { ta: 'அமாவாசை', en: 'Amavasai' };
  return TITHI_NAMES[index % 15];
}

function karanaName(index) {
  if (index <= 0) return { ta: 'கிம்ஸ்துக்னம்', en: 'Kimstughna' };
  if (index >= 57) {
    return [
      { ta: 'சகுனி', en: 'Shakuni' },
      { ta: 'சதுஷ்பாதம்', en: 'Chatushpada' },
      { ta: 'நாகவம்', en: 'Naga' },
    ][Math.min(index - 57, 2)];
  }
  return MOVABLE_KARANAS[(index - 1) % 7];
}

export function placeFor(cityId) {
  return PLACES[cityId] || PLACES.chennai;
}

export function panchangamFor(date, cityId, lite = false) {
  const place = placeFor(cityId);
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const times = sunTimes(year, month, day, place);
  const sunriseUtc = new Date(Date.UTC(year, month - 1, day, 0, 0, 0) + (times.sunrise - place.tz) * 3600000);
  const jd = julianDay(sunriseUtc);
  const ayan = ayanamsa(jd);
  const sun = norm(sunTropical(jd) - ayan);
  const moon = norm(moonTropical(jd) - ayan);
  const tithiIndex = Math.floor(norm(moon - sun) / 12);
  const nakIndex = Math.floor(moon / (360 / 27)) % 27;
  const yogaIndex = Math.floor(norm(moon + sun) / (360 / 27)) % 27;
  const karanaIndex = Math.floor(norm(moon - sun) / 6) % 60;
  const solarMonth = Math.floor(sun / 30) % 12;
  const solarDay = Math.floor(sun % 30) + 1;
  const weekday = date.getDay();
  const shukla = tithiIndex < 15;
  const tithiName = tithiByIndex(tithiIndex);
  const tithiSpan = lite ? null : firstChange(date, cityId, (sunLon, moonLon) => Math.floor(norm(moonLon - sunLon) / 12) % 30);
  const nakSpan = lite ? null : firstChange(date, cityId, (_sunLon, moonLon) => Math.floor(moonLon / (360 / 27)) % 27);
  const yogaSpan = lite ? null : firstChange(date, cityId, (sunLon, moonLon) => Math.floor(norm(moonLon + sunLon) / (360 / 27)) % 27);
  const chandra = lite
    ? [NAKSHATRAS[(nakIndex + 12) % 27]]
    : [NAKSHATRAS[(nakSpan.first + 12) % 27]];
  if (!lite && nakSpan.next != null) chandra.push(NAKSHATRAS[(nakSpan.next + 12) % 27]);
  const moonRasis = lite ? [Math.floor(moon / 30) % 12] : [rasiOfNak(nakSpan.first)];
  if (!lite && nakSpan.next != null) {
    const nextRasi = rasiOfNak(nakSpan.next);
    if (nextRasi !== moonRasis[0]) moonRasis.push(nextRasi);
  }

  return {
    weekday: WEEKDAYS[weekday],
    tamilMonth: TAMIL_MONTHS[solarMonth],
    tamilDay: solarDay,
    rasi: RASIS[solarMonth],
    paksham: shukla ? { ta: 'சுக்கில பக்ஷம்', en: 'Shukla paksham' } : { ta: 'கிருஷ்ண பக்ஷம்', en: 'Krishna paksham' },
    tithi: tithiName,
    nakshatra: NAKSHATRAS[nakIndex],
    yogam: YOGAS[yogaIndex],
    karanam: karanaName(karanaIndex),
    sunrise: hoursToLabel(times.sunrise),
    sunset: hoursToLabel(times.sunset),
    rahu: partRange(times.sunrise, times.sunset, RAHU_PART[weekday]),
    yama: partRange(times.sunrise, times.sunset, YAMA_PART[weekday]),
    gulika: partRange(times.sunrise, times.sunset, GULIKA_PART[weekday]),
    tamilYear: tamilYearName(date),
    tithiLine: lite ? tithiName : changeLine(tithiByIndex(tithiSpan.first), tithiSpan.next == null ? null : tithiByIndex(tithiSpan.next), tithiSpan.at),
    nakshatraLine: lite ? NAKSHATRAS[nakIndex] : changeLine(NAKSHATRAS[nakSpan.first], nakSpan.next == null ? null : NAKSHATRAS[nakSpan.next], nakSpan.at),
    yogaLine: lite ? YOGAS[yogaIndex] : changeLine(YOGAS[yogaSpan.first], yogaSpan.next == null ? null : YOGAS[yogaSpan.next], yogaSpan.at),
    chandrashtama: { ta: chandra.map((item) => item.ta).join(', '), en: chandra.map((item) => item.en).join(', ') },
    moonRasis,
    nalla: NALLA[weekday],
    gowri: GOWRI_NALLA[weekday],
    rahuClock: ampmRange(RAHU_CLOCK[weekday]),
    yamaClock: ampmRange(YAMA_CLOCK[weekday]),
    gulikaClock: ampmRange(GULIKA_CLOCK[weekday]),
    soola: SOOLA[weekday],
    waxing: shukla,
    horas: horasFor(
      weekday,
      times.sunrise,
      times.sunset,
      date.toDateString() === new Date().toDateString() ? new Date().getHours() + new Date().getMinutes() / 60 : null,
    ),
  };
}

export function monthGrid(year, month) {
  const first = new Date(year, month, 1);
  const lead = first.getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const cells = Array.from({ length: lead }, () => null);
  for (let day = 1; day <= days; day += 1) cells.push(new Date(year, month, day));
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export { WEEKDAYS };
