import { DAYS, type OpeningHours } from '../lib/hours.ts';

export const business = {
  /** Public name. Update site.config.json when renaming. */
  name: 'Open Hands Foundation',
  tagline: 'Many hands, one neighbourhood.',
  introduction: 'We turn small gifts and spare hours into groceries, reading help, warm homes and first paycheques — right here in Providence.',
  description: 'Open Hands Foundation feeds families, tutors young readers, warms homes and mentors first-time workers across Providence. See our impact, volunteer or give.',
  email: 'hello@openhandsfoundation.org',
  phone: '(401) 555-0147',
  hub: {
    name: 'Open Hands Volunteer Hub',
    floor: '2nd floor',
    street: '60 Fountain Street',
    city: 'Providence',
    region: 'RI',
    zip: '02903',
    country: 'US',
    directions: 'A two-minute walk from Kennedy Plaza.',
    /** Seven local weekdays. Omit both times for a closed day. */
    hours: DAYS.map((day): OpeningHours => {
      if (day === 'Sunday') return { day };
      return { day, opens: '09:00', closes: day === 'Saturday' ? '13:00' : '17:00' };
    }),
  },
  enquiries: {
    introduction: 'Send us a volunteer question, a giving enquiry, a partner referral or a note about sponsoring a drive.',
    response: 'We reply within two working days to arrange the next step.',
  },
  demoNotice: 'Open Hands Foundation is a fictitious organisation created for the Jamstacks gallery.',
};

export const hubAddress = `${business.hub.street}, ${business.hub.city}, ${business.hub.region} ${business.hub.zip}`;
const digits = business.phone.replace(/\D/g, '');
export const phoneHref = `tel:+${digits.length === 10 ? '1' : ''}${digits}`;
