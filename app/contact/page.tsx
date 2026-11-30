import { business, hub } from '../../content/business';
import { pageMetadata } from '../../lib/metadata';
import { ContactCards, ContactHeading, ContactLetter, ContactSpread, EmailFallback, LetterHeading, MessageTips } from '../../components/contact-spread';
import { Issue, Lede, PageHead, PageTitle } from '../../components/page-head';
import { InkIcon } from '../../components/print-art';
import { Paragraph } from '../../components/print-layout';

export const metadata = pageMetadata('/contact/', 'Contact', business.enquiries.introduction);

export default function ContactPage() {
  return <>
    <PageHead art={<InkIcon name="envelope" className="mx-auto w-[55%] max-w-40 -rotate-7 text-accent-ink" />}>
      <Issue>Contact</Issue>
      <PageTitle>Drop us a line</PageTitle>
      <Lede>{business.enquiries.introduction}</Lede>
    </PageHead>

    <ContactSpread>
      <ContactLetter fallback={<EmailFallback>Write to us directly</EmailFallback>}>
        <LetterHeading>Send an enquiry</LetterHeading>
        <Paragraph>{business.enquiries.response}</Paragraph>
        <MessageTips title="What to include">
          <li>The role, program or giving option you have in mind</li>
          <li>Your availability or preferred orientation date</li>
          <li>Your organisation, if you’re writing as a partner</li>
          <li>A phone number if you’d prefer a call</li>
        </MessageTips>
      </ContactLetter>
      <ContactCards><ContactHeading>{hub ? 'Volunteer Hub' : 'Contact details'}</ContactHeading></ContactCards>
    </ContactSpread>
  </>;
}
