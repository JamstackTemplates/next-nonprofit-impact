import { parseOpeningHours } from '../lib/hours.ts';

// Jamstacks setup rewrites these literals. The name, description and time zone come from site.config.json.
export const headline: string = "Many hands, one neighbourhood.";
export const introduction = "We turn small gifts and spare hours into groceries, reading help, warm homes and first paycheques — right here in Providence.";
export const publicEmail = "hello@openhandsfoundation.org";
export const publicPhone: string = "+1 401 555 0147";
export const serviceArea: string = "Providence";

// Keep one line per field so street addresses can contain commas and the region or postcode can be empty.
export const postalAddress = "2nd floor, 60 Fountain Street\nProvidence\nRI\n02903\nUS";
export const hubDirections: string = "A two-minute walk from Kennedy Plaza.";
export const openingSchedule = "Mo-Fr 09:00–17:00; Sa 09:00–13:00";

const [street, city, region, postcode, country] = postalAddress.split('\n');
const countryName = country ? new Intl.DisplayNames('en', { type: 'region' }).of(country) : '';
const regionAndPostcode = [region, postcode].filter(Boolean).join(' ');
const localityLine = [city, regionAndPostcode].filter(Boolean).join(', ');
export const hub = street ? {
  street,
  city,
  region,
  postcode,
  country,
  countryName,
  localityLine,
  mapAddress: [street, localityLine, countryName].filter(Boolean).join(', '),
} : null;

export const business = {
  email: publicEmail,
  phone: publicPhone,
  phoneNumber: publicPhone.replace(/[^\d+]/g, ''),
  hours: parseOpeningHours(openingSchedule),
  enquiries: {
    introduction: 'Send us a volunteer question, a giving enquiry, a partner referral or a note about sponsoring a drive.',
    response: 'We reply within two working days to arrange the next step.',
  },
};
