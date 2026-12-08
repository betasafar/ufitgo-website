import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FileText } from "lucide-react"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <SiteHeader />
      
      {/* Header */}
      <div className="bg-white border-b border-slate-200 py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0a1c12]/5 text-[#0a1c12] mb-6">
            <FileText className="h-8 w-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">Terms of Service</h1>
          <p className="text-slate-500">Last updated: November 2026</p>
        </div>
      </div>

      {/* Content */}
      <main className="flex-1 container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-sm ring-1 ring-slate-100 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="prose prose-slate prose-lg max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-a:text-primary hover:prose-a:text-primary/80">
            <p className="lead text-xl text-slate-600 mb-10">
              Welcome to UfitGo. These terms outline the rules and regulations for the use of our marketplace platform.
            </p>

            <h2 className="text-2xl mt-12 mb-6 pb-2 border-b border-slate-100">1. Acceptance of Terms</h2>
            <p>
              By accessing or using the Service, you signify your agreement to be bound by these Terms. If you do not agree to these terms, you may not access or use the UfitGo platform.
            </p>

            <h2 className="text-2xl mt-12 mb-6 pb-2 border-b border-slate-100">2. User Responsibilities</h2>
            <p>
              When registering an account as a customer or a provider, you must provide accurate, current, and complete information. You must be at least 18 years old and legally eligible to enter into these Terms and use UfitGo&apos;s booking, payment, and savings features. You are solely responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.
            </p>

            <h2 className="text-2xl mt-12 mb-6 pb-2 border-b border-slate-100">3. Platform Role</h2>
            <p>
              UfitGo acts as a digital marketplace connecting customers and independent service providers. We do not directly provide services. Contracts for these services are made directly between the customer and the provider. While we vet providers strictly, UfitGo is not liable for the operational delivery of third-party services.
            </p>

            <h2 id="refund" className="text-2xl mt-12 mb-6 pb-2 border-b border-slate-100 scroll-mt-24">4. Payments and Refunds</h2>
            <p>
              All payments made through UfitGo are processed using integrated third-party payment infrastructure. Refunds for cancelled bookings follow the UfitGo Cancellation Policy in section 5, which every operator on UfitGo has agreed to. The operator processes the refund; UfitGo&apos;s commission and payment processing charges are not refunded.
            </p>

            <h2 className="text-2xl mt-12 mb-6 pb-2 border-b border-slate-100">5. Booking & Savings Cancellation Policy</h2>
            <p className="mb-4">
              <strong>Registration Fees:</strong> Registration fees are non-refundable. They are used immediately to secure your slot and process preliminary logistics.
            </p>
            <p className="mb-4">
              <strong>Initial and Full Payments:</strong> If you cancel, you receive a percentage of the initial and full payments you made, after UfitGo commission and payment processing charges are deducted. The percentage depends on how many days before departure you cancel and on your package type:
            </p>
            <ul className="mb-4 list-disc pl-6">
              <li><strong>Hajj:</strong> 120+ days 100%; 90–119 days 75%; 60–89 days 50%; under 60 days no refund.</li>
              <li><strong>Umrah:</strong> 60+ days 100%; 30–59 days 75%; 14–29 days 50%; under 14 days no refund.</li>
              <li><strong>Tours and all other packages:</strong> 30+ days 100%; 14–29 days 75%; 7–13 days 50%; under 7 days no refund.</li>
            </ul>
            <p className="mb-4">
              UfitGo may update these tables. The table shown to you and accepted before your first payment on a booking applies to that booking for its whole life.
            </p>
            <p className="mb-4">
              <strong>Savings Goals:</strong> If you choose to &quot;Break&quot; a savings goal before it reaches its target or maturity date, an early-exit charge may be deducted from the amount you take out. The charge, and any cap on it, are set by UfitGo from time to time and are shown to you in the app before you confirm. No early-exit charge applies once a goal has matured. The remaining balance is returned to your UfitFlex wallet, from where you can use it or withdraw it to your verified bank account, subject to your account limits.
            </p>
            <p>
              <strong>How to Cancel:</strong> Cancel a paid booking from its Trip page in the UfitGo app. Your cancellation takes effect at the time you confirm it, and that time decides which refund percentage applies. Your operator then processes the refund to you. If the operator cancels your trip, you are owed everything you paid, including the registration fee. If you cannot cancel in the app, contact UfitGo Support.
            </p>

            <h2 className="text-2xl mt-12 mb-6 pb-2 border-b border-slate-100">6. Identity and Face Verification</h2>
            <p className="mb-4">
              To open a wallet or savings account, and to use some security-sensitive features, we must verify who you are. This includes checking your BVN or NIN and, where needed, a live face check in which you blink, smile, open your mouth or turn your head so that a photo of your face can be matched to the photo on your BVN or NIN.
            </p>
            <p className="mb-4">
              <strong>Your consent.</strong> Before any face check starts, the app explains what we collect and why, and asks for your separate, explicit agreement. We record when you agreed, which version of the wording you agreed to, and the device you used. How we handle face images is described in our <a href="/privacy">Privacy Policy</a>.
            </p>
            <p className="mb-4">
              <strong>Withdrawing consent.</strong> You may withdraw your consent at any time, yourself, in the app under Security Settings. It takes effect immediately and we delete your saved face selfie. We do not take withdrawals of consent by email or by form. Until you agree again and repeat the face match, you will not be able to change your transaction PIN or secret question, or use features that need a face check to confirm it is you.
            </p>
            <p>
              <strong>If verification fails.</strong> We may decline, limit or suspend an account or a feature if we cannot verify your identity, if the details you give do not match official records, or if we suspect fraud. You can contact support to have a failed check reviewed.
            </p>

            <h2 className="text-2xl mt-12 mb-6 pb-2 border-b border-slate-100">7. Governing Law</h2>
            <p>
              These Terms shall be governed and construed in accordance with the laws of the Federal Republic of Nigeria, without regard to its conflict of law provisions.
            </p>

            <div className="mt-16 p-6 bg-slate-50 rounded-2xl border border-slate-100 text-center">
              <h3 className="font-semibold text-lg text-slate-900 mb-2">Legal Enquiries</h3>
              <p className="text-slate-600 mb-4">Contact our legal team for any clarifications on these terms.</p>
              <a href="mailto:legal@ufitgo.ng" className="inline-flex items-center justify-center rounded-full bg-white border border-slate-200 px-6 py-2.5 text-sm font-medium text-slate-900 shadow-sm transition-colors hover:bg-slate-50">
                legal@ufitgo.ng
              </a>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
