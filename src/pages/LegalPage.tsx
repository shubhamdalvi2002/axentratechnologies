import React from 'react';
import { COMPANY } from '../data/company';
import { PageMeta } from '../components/PageMeta';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';

interface LegalPageProps {
  type: 'privacy' | 'terms';
}

export const LegalPage: React.FC<LegalPageProps> = ({ type }) => {
  const isPrivacy = type === 'privacy';

  return (
    <>
      <PageMeta
        title={
          isPrivacy
            ? 'Privacy Policy — Axentra Technologies'
            : 'Terms of Service — Axentra Technologies'
        }
        description={
          isPrivacy
            ? 'Privacy practices for Axentra Technologies website and project inquiry submissions.'
            : 'Terms governing use of the Axentra Technologies website and internship workspace.'
        }
      />

      <Section variant="white" className="pt-16 pb-24">
        <Container size="narrow">
          <Reveal direction="down" immediate>
            <SectionHeading
              eyebrow="Legal"
              title={isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
              align="left"
              as="h1"
            />
          </Reveal>

          <Reveal direction="up" immediate delay={0.1}>
            <div className="mt-10 space-y-6 text-[15px] leading-[1.7] text-[#6e6e73]">
            {isPrivacy ? (
              <>
                <p>
                  {COMPANY.legalName} respects your privacy. Information submitted through our
                  project inquiry form (such as your name, organization, email address, phone
                  number, and project description) is used solely to review your request and
                  communicate with you regarding your project.
                </p>
                <p>
                  Browser-based internship workspace progress (selected domain tracks, draft task
                  submissions, and locally verified records) is stored locally in your browser via
                  localStorage unless otherwise specified.
                </p>
                <p>
                  For any privacy questions or data removal requests, contact us at{' '}
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="text-[#0066cc] hover:underline"
                  >
                    {COMPANY.email}
                  </a>
                  .
                </p>
              </>
            ) : (
              <>
                <p>
                  By accessing the {COMPANY.legalName} website, you agree to use its pages,
                  contact forms, and internship workspace tools responsibly and for lawful purposes.
                </p>
                <p>
                  Project engagements, timelines, deliverables, and pricing are governed by separate
                  written agreements executed between {COMPANY.legalName} and each client.
                </p>
                <p>
                  For questions regarding these terms, reach out to{' '}
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="text-[#0066cc] hover:underline"
                  >
                    {COMPANY.email}
                  </a>
                  .
                </p>
              </>
            )}
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
};
