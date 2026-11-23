import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Shield } from "lucide-react"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <SiteHeader />
      
      {/* Header */}
      <div className="bg-white border-b border-slate-200 py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-6">
            <Shield className="h-8 w-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">Privacy Policy</h1>
          <p className="text-slate-500">Last updated: November 2026</p>
        </div>
      </div>

      {/* Content */}
      <main className="flex-1 container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-sm ring-1 ring-slate-100 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="prose prose-slate prose-lg max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-a:text-primary hover:prose-a:text-primary/80">
            <p className="lead text-xl text-slate-600 mb-10">
              At UfitGo, we consider your privacy to be of the utmost importance. This Privacy Policy details the steps we take to protect your personal information when you use our services.
            </p>

            <h2 className="text-2xl mt-12 mb-6 pb-2 border-b border-slate-100">1. Information We Collect</h2>
            <p>
              We collect information to provide better services to all our users. The types of personal information we collect include:
            </p>
            <ul className="space-y-3 mt-4">
              <li className="flex items-start">
                <span className="h-2 w-2 mt-2.5 mr-3 rounded-full bg-primary flex-shrink-0" />
                <span><strong>Personal Data:</strong> Name, email address, phone number, and physical address provided during account creation.</span>
              </li>
              <li className="flex items-start">
                <span className="h-2 w-2 mt-2.5 mr-3 rounded-full bg-primary flex-shrink-0" />
                <span><strong>Financial Data:</strong> Secure payment tokens and transaction history. We do not store raw credit card numbers.</span>
              </li>
              <li className="flex items-start">
                <span className="h-2 w-2 mt-2.5 mr-3 rounded-full bg-primary flex-shrink-0" />
                <span><strong>Identity Data:</strong> Your BVN or NIN, verified name, date of birth and gender, which we use to verify your identity as financial regulations require.</span>
              </li>
              <li className="flex items-start">
                <span className="h-2 w-2 mt-2.5 mr-3 rounded-full bg-primary flex-shrink-0" />
                <span><strong>Face images (biometric data):</strong> Photos of your face taken during a live face check, and a saved selfie from your face match. See section 3 below.</span>
              </li>
              <li className="flex items-start">
                <span className="h-2 w-2 mt-2.5 mr-3 rounded-full bg-primary flex-shrink-0" />
                <span><strong>Usage Data:</strong> Analytics on how you navigate our platform to help us improve the user experience.</span>
              </li>
            </ul>

            <h2 className="text-2xl mt-12 mb-6 pb-2 border-b border-slate-100">2. How We Use Information</h2>
            <p>
              UfitGo utilizes your data strictly for operational enhancements and service delivery:
            </p>
            <ul className="space-y-3 mt-4">
              <li className="flex items-start">
                <span className="h-2 w-2 mt-2.5 mr-3 rounded-full bg-slate-300 flex-shrink-0" />
                <span>Processing bookings and facilitating communication with tour operators.</span>
              </li>
              <li className="flex items-start">
                <span className="h-2 w-2 mt-2.5 mr-3 rounded-full bg-slate-300 flex-shrink-0" />
                <span>Sending important alerts regarding your Hajj or Umrah itinerary.</span>
              </li>
              <li className="flex items-start">
                <span className="h-2 w-2 mt-2.5 mr-3 rounded-full bg-slate-300 flex-shrink-0" />
                <span>Fraud prevention and securing the UfitGo ecosystem.</span>
              </li>
              <li className="flex items-start">
                <span className="h-2 w-2 mt-2.5 mr-3 rounded-full bg-slate-300 flex-shrink-0" />
                <span>Verifying your identity and, with your consent, confirming that it is really you when you change your transaction PIN or secret question or use sensitive card features.</span>
              </li>
            </ul>

            <h2 className="text-2xl mt-12 mb-6 pb-2 border-b border-slate-100">3. Face Verification and Biometric Data</h2>
            <p>
              A photo of your face that we use to identify you is sensitive personal data. We handle it as follows.
            </p>
            <ul className="space-y-3 mt-4">
              <li className="flex items-start">
                <span className="h-2 w-2 mt-2.5 mr-3 rounded-full bg-primary flex-shrink-0" />
                <span><strong>What we collect:</strong> Photos taken during a short live check in which you blink, smile, open your mouth or turn your head, and a saved selfie from the face match against your BVN or NIN photo.</span>
              </li>
              <li className="flex items-start">
                <span className="h-2 w-2 mt-2.5 mr-3 rounded-full bg-primary flex-shrink-0" />
                <span><strong>Why, and our legal basis:</strong> To match your face to the photo on your BVN or NIN and confirm a real person is present, and later to confirm it is you when you change your PIN or secret question or unlock sensitive card actions. We ask for your explicit consent before any face check starts and record when you gave it, the wording you agreed to, and your device. Checking your BVN or NIN is also required of us by financial regulations.</span>
              </li>
              <li className="flex items-start">
                <span className="h-2 w-2 mt-2.5 mr-3 rounded-full bg-primary flex-shrink-0" />
                <span><strong>Who handles it:</strong> Our identity verification partners (for example Dojah) compare your face with your BVN or NIN record, and our own face-matching service, hosted on secure cloud infrastructure, compares later photos with your saved selfie. Your saved selfie is kept in private storage. Only authorised UfitGo staff can open it, and each time it is opened we record who did so.</span>
              </li>
              <li className="flex items-start">
                <span className="h-2 w-2 mt-2.5 mr-3 rounded-full bg-primary flex-shrink-0" />
                <span><strong>How long we keep it:</strong> We keep your saved selfie while your account is active. We delete it when you withdraw your consent or delete your account. If an automatic check fails and a photo is sent for manual review, it is kept with that review record. We may keep verification records that the law requires us to keep, for as long as the law requires.</span>
              </li>
              <li className="flex items-start">
                <span className="h-2 w-2 mt-2.5 mr-3 rounded-full bg-primary flex-shrink-0" />
                <span><strong>Your choice:</strong> You can withdraw your consent at any time, yourself, in the app under Security Settings. It takes effect immediately and we delete your saved selfie. We do not take withdrawals by email or by form. You will need to agree again and repeat the face match before you can change your PIN or secret question.</span>
              </li>
            </ul>

            <h2 className="text-2xl mt-12 mb-6 pb-2 border-b border-slate-100">4. Data Security</h2>
            <p>
              We implement state-of-the-art security measures. Your data is encrypted in transit using TLS and encrypted at rest on secure cloud servers. Access to your personal data is strictly limited to authorized personnel, and access to saved face selfies is recorded.
            </p>

            <h2 className="text-2xl mt-12 mb-6 pb-2 border-b border-slate-100">5. Account Deletion</h2>
            <p>
              You may request deletion of your UfitGo account and associated personal information at any time. Visit our <a href="/account-deletion">Account Deletion page</a> for the in-app steps and support request option. Deleting your account also deletes your saved face selfie. We may keep records that the law requires us to keep.
            </p>

            <h2 className="text-2xl mt-12 mb-6 pb-2 border-b border-slate-100">6. Your Rights</h2>
            <p>
              Under the Nigeria Data Protection Act 2023 you may ask us for access to your personal data, ask us to correct it, ask us to delete it, object to certain processing, and withdraw any consent you gave, at any time. <strong>You withdraw your face verification consent yourself, in the app, under Security Settings.</strong> It takes effect immediately and your saved face selfie is deleted. We do not take withdrawals of consent by email or by form. For any other request, write to <a href="mailto:privacy@ufitgo.ng">privacy@ufitgo.ng</a>. 
              We want to resolve any concern directly, so please contact us first. You also have the right to lodge a complaint with the Nigeria Data Protection Commission.
            </p>

            <div className="mt-16 p-6 bg-slate-50 rounded-2xl border border-slate-100 text-center">
              <h3 className="font-semibold text-lg text-slate-900 mb-2">Have Questions?</h3>
              <p className="text-slate-600 mb-4">Our privacy team is available to address any concerns.</p>
              <a href="mailto:privacy@ufitgo.ng" className="inline-flex items-center justify-center rounded-full bg-white border border-slate-200 px-6 py-2.5 text-sm font-medium text-slate-900 shadow-sm transition-colors hover:bg-slate-50">
                Contact Privacy Team
              </a>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
