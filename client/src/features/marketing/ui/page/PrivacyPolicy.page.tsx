import LegalPageLayout from "@/shared/components/layouts/legal-layout";

const sections = [
  {
    title: "Information We Collect",
    content:
      "This section explains the personal information and technical data collected when you create an account, use our platform, or interact with its features.",
  },
  {
    title: "How We Use Your Information",
    content:
      "Explain how account information and usage data are used to provide, maintain, secure, and improve Thought Space.",
  },
  {
    title: "Content You Publish",
    content:
      "Explain how publicly published articles, profile information, and other user-generated content are displayed and made accessible to other users.",
  },
  {
    title: "Cookies and Sessions",
    content:
      "Describe the cookies and similar technologies used for authentication, session management, preferences, and other platform functionality.",
  },
  {
    title: "Data Storage and Security",
    content:
      "Explain where user information is stored, the security measures used to protect it, and how long different types of information are retained.",
  },
  {
    title: "Third-Party Services",
    content:
      "Identify any third-party services that process user information on behalf of Thought Space, and explain what information they receive and why.",
  },
  {
    title: "Your Privacy Rights",
    content:
      "Explain how users can access, correct, export, or request deletion of their personal information, subject to applicable laws.",
  },
  {
    title: "Changes to This Policy",
    content:
      "We may update this Privacy Policy as our platform evolves. Changes will be published on this page along with an updated revision date.",
  },
  {
    title: "Contact Us",
    content:
      "Explain how users can contact you with questions, concerns, or requests relating to their personal information.",
  },
];

const PrivacyPolicy = () => {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      description="Your privacy matters. Learn what information Thought Space handles, how it is used, and how you can manage it."
      lastUpdated="Replace with publication date"
      sections={sections}
    />
  );
};

export default PrivacyPolicy;
