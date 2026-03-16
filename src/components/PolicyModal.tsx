import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PolicyModalProps {
  isOpen: boolean;
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function PolicyModal({ isOpen, type, onClose }: PolicyModalProps) {
  if (!isOpen || !type) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="relative w-full max-w-4xl max-h-full bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-zinc-200 dark:border-zinc-800"
        >
          <div className="flex items-center justify-between p-6 border-b border-zinc-200 dark:border-zinc-800">
            <h2 className="text-2xl font-display font-bold text-zinc-900 dark:text-white">
              {type === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
            </h2>
            <button
              onClick={onClose}
              className="p-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
            >
              <X size={24} />
            </button>
          </div>
          
          <div className="p-6 md:p-8 overflow-y-auto text-zinc-700 dark:text-zinc-300 space-y-4 text-sm md:text-base leading-relaxed">
            {type === 'privacy' ? <PrivacyPolicyContent /> : <TermsOfServiceContent />}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

function PrivacyPolicyContent() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2">Privacy Policy</h1>
        <p className="font-semibold text-zinc-900 dark:text-white">Fulcrum Mobility Limited</p>
        <p className="text-sm text-zinc-500 mt-2">
          <strong>Effective Date:</strong> 7/03/2025<br/>
          <strong>Last Updated:</strong> 12/03/2026
        </p>
      </div>

      <hr className="border-zinc-200 dark:border-zinc-800" />

      <div className="bg-zinc-100 dark:bg-zinc-800/50 p-4 rounded-lg">
        <p className="italic text-sm">
          <strong>Important Legal Notice:</strong> This Privacy Policy is designed to comply with UK GDPR and Data Protection Act 2018.
        </p>
      </div>

      <hr className="border-zinc-200 dark:border-zinc-800" />

      <section>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mt-8 mb-4">1. Who We Are</h2>
        <p className="mb-4">Fulcrum Mobility Limited is a UK-based Original Equipment Manufacturer specialising in sustainable mobility solutions, electric two-wheelers, and strategic consulting services.</p>
        
        <p className="font-semibold text-zinc-900 dark:text-white mb-2">Company Details:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li><strong>Legal Name:</strong> Fulcrum Mobility Limited</li>
          <li><strong>Company Number:</strong> 16379710</li>
          <li><strong>Registered Office:</strong> [Insert registered address]</li>
          <li><strong>Email:</strong> contact@fulcrummobility.co.uk</li>
          <li><strong>Website:</strong> www.fulcrummoto.com</li>
          <li><strong>Data Controller:</strong> Fulcrum Mobility Limited</li>
        </ul>
        
        <p><strong>Strategic Operations:</strong> We operate internationally with strategic partnerships including Falkyn Global (Kingdom of Saudi Arabia) and operational partners in India.</p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mt-8 mb-4">2. Information We Collect</h2>
        
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mt-6 mb-2">2.1 Information You Provide Directly</h3>
        <p className="font-semibold mt-4 mb-2">Contact and Enquiry Information:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>Name, email address, telephone number</li>
          <li>Company/organisation details</li>
          <li>Nature of enquiry (product interest, partnership, consulting, investment)</li>
          <li>Any additional information in contact forms or communications</li>
        </ul>
        
        <p className="font-semibold mt-4 mb-2">Vehicle Launch Interest:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>Registration details for electric two-wheeler launch updates</li>
          <li>Preferred communication methods</li>
          <li>Specific product interests or requirements</li>
        </ul>
        
        <p className="font-semibold mt-4 mb-2">Business Partnership Information:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>Professional contact details for dealership, consulting, or investment enquiries</li>
          <li>Company information and business requirements</li>
          <li>Technical specifications or partnership needs</li>
        </ul>

        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mt-6 mb-2">2.2 Information Collected Automatically</h3>
        <p className="font-semibold mt-4 mb-2">Website Usage Data:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>IP address and general location (country/region)</li>
          <li>Browser type, version, and device information</li>
          <li>Pages visited, time spent, and navigation patterns</li>
          <li>Referring websites and search terms</li>
          <li>Date and time of access</li>
        </ul>

        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mt-6 mb-2">2.3 Information from Third Parties</h3>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>LinkedIn and professional networking platform interactions</li>
          <li>Information from our strategic partners (Falkyn Global, operational partners)</li>
          <li>Publicly available business information</li>
          <li>Referrals from business partners</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mt-8 mb-4">3. How We Use Your Information</h2>
        
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mt-6 mb-2">3.1 Legal Bases for Processing</h3>
        <p className="mb-2">We process your personal data under these lawful bases:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li><strong>Legitimate Interests:</strong> Operating our business, responding to enquiries, developing partnerships</li>
          <li><strong>Contract Performance:</strong> Fulfilling agreements for consulting services or product reservations</li>
          <li><strong>Consent:</strong> Marketing communications and certain data processing activities</li>
          <li><strong>Legal Obligations:</strong> Compliance with UK company law and regulations</li>
        </ul>

        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mt-6 mb-2">3.2 Purposes</h3>
        <p className="font-semibold mt-4 mb-2">Business Operations:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>Responding to enquiries about our electric two-wheelers, consulting services, or partnerships</li>
          <li>Managing pre-launch registrations and product launch communications</li>
          <li>Developing multi-brand dealership and strategic partnerships</li>
          <li>Providing consulting services for mobility transformation</li>
        </ul>
        
        <p className="font-semibold mt-4 mb-2">Communications:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>Sending updates about product development and launch timelines</li>
          <li>Sharing company news, industry insights, and relevant information</li>
          <li>Managing newsletter subscriptions and marketing preferences</li>
        </ul>
        
        <p className="font-semibold mt-4 mb-2">Website and Service Improvement:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>Analysing website usage to enhance user experience</li>
          <li>Improving our products, services, and content based on user feedback</li>
          <li>Ensuring website security and functionality</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mt-8 mb-4">4. Data Sharing and International Transfers</h2>
        
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mt-6 mb-2">4.1 When We Share Information</h3>
        <p className="font-semibold mt-4 mb-2">Strategic Partners:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>Falkyn Global (Kingdom of Saudi Arabia) - our strategic investor for relevant business activities</li>
          <li>Operational partners in India for manufacturing and technical support</li>
          <li>Academic and technology partners (WMG, Denchi, iNetic, GL Tech, DES) for R&D projects</li>
        </ul>
        
        <p className="font-semibold mt-4 mb-2">Service Providers:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>Website hosting, analytics, and technical support services</li>
          <li>Email communication and customer relationship management platforms</li>
          <li>Professional advisers (legal, financial, accounting) under confidentiality obligations</li>
        </ul>
        
        <p className="font-semibold mt-4 mb-2">Legal Requirements:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>Regulatory authorities, courts, or law enforcement when legally required</li>
          <li>Protection of our legal rights, prevention of fraud, or ensuring safety</li>
        </ul>

        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mt-6 mb-2">4.2 International Data Transfers</h3>
        <p className="font-semibold mt-4 mb-2">Safeguards for International Transfers:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>Standard Contractual Clauses approved for UK transfers</li>
          <li>Data Processing Agreements with enhanced security requirements</li>
          <li>Regular compliance audits and security assessments</li>
          <li>Appropriate technical and organisational measures</li>
        </ul>
        
        <p className="font-semibold mt-4 mb-2">Specific Transfer Locations:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li><strong>Saudi Arabia:</strong> Data shared with Falkyn Global under appropriate safeguards</li>
          <li><strong>India:</strong> Technical and operational data shared with manufacturing partners</li>
          <li><strong>EU:</strong> Potential data sharing with European business partners</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mt-8 mb-4">5. Data Retention</h2>
        <ul className="list-disc pl-5 space-y-2 mb-4">
          <li><strong>General Enquiries:</strong> 24 months from last contact, unless ongoing business relationship developed</li>
          <li><strong>Business Partnerships:</strong> 7 years following conclusion of relationship for legal and tax compliance</li>
          <li><strong>Marketing Subscriptions:</strong> Until you unsubscribe, with essential records retained for compliance</li>
          <li><strong>Website Analytics:</strong> 26 months in anonymised form for trend analysis</li>
          <li><strong>Legal Records:</strong> As required by UK company law and tax regulations (typically 6-7 years)</li>
          <li><strong>Secure Deletion:</strong> All expired data is securely deleted using industry-standard methods</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mt-8 mb-4">6. Your Rights Under UK GDPR</h2>
        <p className="mb-4">You have the following rights regarding your personal data:</p>
        <ul className="list-disc pl-5 space-y-2 mb-4">
          <li><strong>Access:</strong> Request copies of your personal data and information about processing</li>
          <li><strong>Rectification:</strong> Request correction of inaccurate or incomplete information</li>
          <li><strong>Erasure:</strong> Request deletion in certain circumstances</li>
          <li><strong>Restriction:</strong> Limit processing in specific situations</li>
          <li><strong>Portability:</strong> Receive your data in structured, machine-readable format</li>
          <li><strong>Object:</strong> Object to processing based on legitimate interests or direct marketing</li>
          <li><strong>Withdraw Consent:</strong> Withdraw consent for processing that relies on your consent</li>
        </ul>
        <p className="mb-2"><strong>Exercise Your Rights:</strong> Contact us at contact@fulcrummobility.co.uk with "Data Protection Request" in the subject line. We respond within one month.</p>
        <p><strong>Right to Complain:</strong> Contact the Information Commissioner's Office (ICO) at www.ico.org.uk if you're unhappy with our data handling.</p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mt-8 mb-4">7. Cookies and Tracking Technologies</h2>
        
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mt-6 mb-2">7.1 Types of Cookies</h3>
        <ul className="list-disc pl-5 space-y-2 mb-4">
          <li><strong>Essential Cookies:</strong> Required for website functionality and security</li>
          <li><strong>Analytics Cookies:</strong> Help us understand website usage and improve performance</li>
          <li><strong>Functionality Cookies:</strong> Remember your preferences and enhance user experience</li>
          <li><strong>Marketing Cookies:</strong> Enable targeted content and measure campaign effectiveness</li>
        </ul>
        
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mt-6 mb-2">7.2 Managing Cookies</h3>
        <p className="mb-2">You can control cookies through your browser settings:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li><strong>Chrome:</strong> Settings &gt; Privacy and Security &gt; Cookies</li>
          <li><strong>Firefox:</strong> Settings &gt; Privacy &amp; Security &gt; Cookies</li>
          <li><strong>Safari:</strong> Preferences &gt; Privacy &gt; Cookies</li>
          <li><strong>Edge:</strong> Settings &gt; Privacy &gt; Cookies</li>
        </ul>
        <p><strong>Note:</strong> Disabling certain cookies may affect website functionality.</p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mt-8 mb-4">8. Data Security</h2>
        <p className="font-semibold mt-4 mb-2">Technical Measures:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>Encryption of data in transit and at rest</li>
          <li>Secure socket layer (SSL) technology</li>
          <li>Regular security updates and monitoring</li>
          <li>Firewall protection and access controls</li>
        </ul>
        
        <p className="font-semibold mt-4 mb-2">Organisational Measures:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>Staff training on data protection</li>
          <li>Access controls and confidentiality agreements</li>
          <li>Regular security audits and assessments</li>
          <li>Incident response procedures</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mt-8 mb-4">9. Contact Information</h2>
        <p className="mb-4">
          <strong>Data Protection Enquiries:</strong><br/>
          Email: contact@fulcrummobility.co.uk<br/>
          Subject: "Privacy Policy Enquiry"
        </p>
        <p className="font-semibold mb-2">Company Leadership:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>Ashish Krishnamohan Joshi - Founder &amp; Director</li>
          <li>Imran Ismail Mulla - Founder &amp; Director</li>
        </ul>
        <p>We respond to privacy enquiries within 5 business days.</p>
      </section>
    </div>
  );
}

function TermsOfServiceContent() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2">Terms of Service</h1>
        <p className="font-semibold text-zinc-900 dark:text-white">Fulcrum Mobility Limited</p>
        <p className="text-sm text-zinc-500 mt-2">
          <strong>Effective Date:</strong> 07/04/2025<br/>
          <strong>Last Updated:</strong> 12/03/2026
        </p>
      </div>

      <hr className="border-zinc-200 dark:border-zinc-800" />

      <section>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mt-8 mb-4">1. About These Terms</h2>
        <p className="mb-4">These Terms of Service govern your use of the Fulcrum Mobility Limited website (www.fulcrummoto.com) and our services. By using our website or services, you agree to these Terms.</p>
        
        <p className="font-semibold text-zinc-900 dark:text-white mb-2">Company Information:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li><strong>Legal Name:</strong> Fulcrum Mobility Limited</li>
          <li><strong>Company Number:</strong> 16379710</li>
          <li><strong>Registered:</strong> England &amp; Wales</li>
          <li><strong>Email:</strong> contact@fulcrummobility.co.uk</li>
          <li><strong>SIC Code:</strong> 29100 - Manufacture of Motor Vehicles</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mt-8 mb-4">2. Our Services</h2>
        <p className="mb-2">Fulcrum Mobility is a UK-based Original Equipment Manufacturer providing:</p>
        <ul className="list-disc pl-5 space-y-2 mb-4">
          <li><strong>Research &amp; Development:</strong> Electric two-wheeler development and mobility technologies</li>
          <li><strong>Consulting Services:</strong> Strategic advisory for mobility transformation, manufacturing, and regulatory compliance</li>
          <li><strong>Multi-Brand Operations:</strong> Dealership networks and distribution partnerships</li>
          <li><strong>Product Development:</strong> Our flagship electric motorcycle platform (currently in development)</li>
        </ul>
        <div className="bg-zinc-100 dark:bg-zinc-800/50 p-4 rounded-lg">
          <p className="text-sm"><strong>Important Note:</strong> Our electric two-wheelers are currently in development and not yet available for purchase.</p>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mt-8 mb-4">3. Acceptable Use</h2>
        
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mt-6 mb-2">3.1 Permitted Use</h3>
        <p className="mb-2">You may use our website to:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>Research our products and services</li>
          <li>Submit enquiries about vehicles, partnerships, or consulting</li>
          <li>Register interest for product launch notifications</li>
          <li>Access educational content and company information</li>
        </ul>

        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mt-6 mb-2">3.2 Prohibited Activities</h3>
        <p className="mb-2">You must not:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>Use our website for unlawful purposes</li>
          <li>Attempt unauthorised access to our systems</li>
          <li>Introduce viruses or harmful code</li>
          <li>Copy or reproduce our content without permission</li>
          <li>Use our intellectual property commercially without licence</li>
          <li>Provide false or misleading information</li>
          <li>Interfere with website functionality or security</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mt-8 mb-4">4. Product Information and Pre-Launch Registrations</h2>
        
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mt-6 mb-2">4.1 Development Status</h3>
        <p className="mb-2">Our electric motorcycle platform is currently in development. All specifications, features, pricing, and timelines are:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>Subject to change without notice</li>
          <li>Based on current development targets</li>
          <li>Not binding commitments or guarantees</li>
          <li>Dependent on successful testing and regulatory approval</li>
        </ul>

        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mt-6 mb-2">4.2 Registration of Interest</h3>
        <p className="mb-2">When you register interest in our vehicle launch:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>You express preliminary interest, not a purchase commitment</li>
          <li>Registration doesn't guarantee product availability or priority</li>
          <li>We'll contact you when products become available</li>
          <li>You may withdraw registration at any time</li>
          <li>No binding purchase obligation exists until formal agreement</li>
        </ul>

        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mt-6 mb-2">4.3 Specifications Disclaimer</h3>
        <p className="mb-2">Product information including range, performance, and pricing:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>Reflects current engineering targets</li>
          <li>May vary from final production specifications</li>
          <li>Requires regulatory certification before market launch</li>
          <li>Is provided without warranty of accuracy</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mt-8 mb-4">5. Intellectual Property</h2>
        
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mt-6 mb-2">5.1 Our Rights</h3>
        <p className="mb-4">All website content, including vehicle designs, technical specifications, logos, and branding, is owned by or licensed to Fulcrum Mobility Limited and protected by UK and international intellectual property laws.</p>
        
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mt-6 mb-2">5.2 Your Limited Licence</h3>
        <p className="mb-2">You may:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>View and browse our website for personal use</li>
          <li>Print pages for personal reference</li>
          <li>Share content via provided social sharing functions</li>
        </ul>

        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mt-6 mb-2">5.3 Restrictions</h3>
        <p className="mb-2">You may not:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>Copy, reproduce, or distribute our content commercially</li>
          <li>Modify or create derivative works</li>
          <li>Remove copyright notices or proprietary markings</li>
          <li>Use our trademarks without written permission</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mt-8 mb-4">6. Third-Party Links</h2>
        <p className="mb-2">Our website contains links to third-party sites including:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>LinkedIn profiles of our leadership team</li>
          <li>Partner organisations and strategic investors</li>
          <li>Industry resources and social media platforms</li>
        </ul>
        <p>We don't control or endorse third-party sites and aren't responsible for their content or privacy practices. Access them at your own risk.</p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mt-8 mb-4">7. Disclaimers and Limitations</h2>
        
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mt-6 mb-2">7.1 Website "As Is"</h3>
        <p className="mb-2">Our website and services are provided "as is" without warranties of any kind. We don't guarantee:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>Accuracy or completeness of information</li>
          <li>Uninterrupted or error-free operation</li>
          <li>Freedom from viruses or harmful components</li>
        </ul>

        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mt-6 mb-2">7.2 Limitation of Liability</h3>
        <p className="mb-2">To the maximum extent permitted by UK law:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>We exclude liability for indirect, consequential, or special damages</li>
          <li>Our total liability is limited to £100 or the minimum permitted by law</li>
          <li>Nothing excludes liability for death, personal injury, fraud, or other non-excludable liabilities</li>
        </ul>

        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mt-6 mb-2">7.3 No Professional Advice</h3>
        <p>Website content is for general information only and doesn't constitute professional, technical, financial, or legal advice.</p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mt-8 mb-4">8. Privacy and Data Protection</h2>
        <p>Your use of our website is governed by our Privacy Policy, which explains how we collect, use, and protect your personal information. By using our services, you consent to data processing as described in our Privacy Policy.</p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mt-8 mb-4">9. Changes and Termination</h2>
        
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mt-6 mb-2">9.1 Changes to Terms</h3>
        <p className="mb-2">We may update these Terms at any time. Material changes will be communicated via:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>Email to registered users</li>
          <li>Prominent website notices</li>
          <li>Updated "Last Modified" date</li>
        </ul>
        <p>Continued use after changes constitutes acceptance of revised Terms.</p>

        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mt-6 mb-2">9.2 Termination</h3>
        <p className="mb-2">We may suspend or terminate your access for:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>Breach of these Terms</li>
          <li>Fraudulent or illegal activity</li>
          <li>Actions that harm our business or others</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mt-8 mb-4">10. Governing Law</h2>
        <p className="mb-4">These Terms are governed by English and Welsh law. Any disputes will be subject to the exclusive jurisdiction of English and Welsh courts.</p>
        <p>Before formal legal proceedings, we encourage contacting us for informal resolution at contact@fulcrummobility.co.uk.</p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mt-8 mb-4">11. Contact Information</h2>
        <p className="mb-4">
          <strong>General Enquiries:</strong><br/>
          Email: contact@fulcrummobility.co.uk<br/>
          Website: www.fulcrummoto.com
        </p>
        
        <p className="font-semibold mb-2">Leadership Team:</p>
        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>Ashish Krishnamohan Joshi - Co-founder &amp; Director (linkedin.com/in/ashishkjoshi)</li>
          <li>Imran Ismail Mulla - Co-founder &amp; Director (linkedin.com/in/mullaimran)</li>
        </ul>
        
        <p className="mb-4">
          <strong>Strategic Investor:</strong><br/>
          Falkyn Global, Jeddah, Kingdom of Saudi Arabia (CR LIC NO: 7051102981)
        </p>
      </section>

      <hr className="border-zinc-200 dark:border-zinc-800" />
      <p className="text-sm text-zinc-500">© 2026 Fulcrum Mobility Limited. All rights reserved.</p>
    </div>
  );
}
