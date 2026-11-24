import LegalPageLayout from "@/shared/components/layouts/legal-layout";

const sections = [
  {
    title: "Acceptance of Terms",
    content:
      "By accessing or using Thought Space, you agree to these Terms of Service. If you do not agree with these terms, you should not use the platform.",
  },
  {
    title: "Your Account",
    content:
      "You are responsible for maintaining the security of your account and keeping your account information accurate. You are responsible for activities performed through your account.",
  },
  {
    title: "User Content",
    content:
      "You retain ownership of the content you create and publish on Thought Space. By publishing content, you grant us permission to host, display, and distribute it as necessary to operate the platform.",
  },
  {
    title: "Acceptable Use",
    content:
      "You agree not to use Thought Space to publish unlawful, harmful, misleading, or abusive content, or to interfere with the platform's operation or other users' experience.",
  },
  {
    title: "Content and Account Removal",
    content:
      "We reserve the right to remove content or restrict accounts that violate these terms, subject to applicable laws and our moderation policies.",
  },
  {
    title: "Limitation of Liability",
    content:
      "To the extent permitted by applicable law, Thought Space is not liable for indirect or consequential damages arising from your use of the platform.",
  },
  {
    title: "Changes to These Terms",
    content:
      "We may update these terms from time to time. Any changes will be reflected on this page along with an updated revision date.",
  },
  {
    title: "Contact Us",
    content:
      "If you have questions about these terms, please contact us through our designated support channel.",
  },
];

const TermsOfService = () => {
  return (
    <LegalPageLayout
      title="Terms of Service"
      description="The rules and guidelines for using Thought Space. Please read these terms carefully before using our platform."
      lastUpdated="Replace with publication date"
      sections={sections}
    />
  );
};

export default TermsOfService;
