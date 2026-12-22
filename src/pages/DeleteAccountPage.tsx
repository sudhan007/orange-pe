import { useEffect } from 'react';
import { PageHero } from '../components/common/PageHero';

export function DeleteAccountPage() {
  useEffect(() => {
    document.title = 'Delete Your Account | Orange Pe';
    return () => {
      document.title = 'Orange Pe – Pay Smart. Stay Secure.';
    };
  }, []);

  return (
    <div className="animate-fade">
      <PageHero
        eyebrow="Legal"
        title={
          <>
            Delete Your <span className="grad-text">Account</span>
          </>
        }
        description="orangepe.in — Steps to permanently delete your Orange Pe account."
      />

      <section className="py-[60px] md:py-[85px]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 text-ink-2 text-[16px] leading-[1.75] space-y-6">
          <p>
            We&rsquo;re sorry to see you go! If you&rsquo;ve decided to delete
            your Orange Pe account, follow these simple steps:
          </p>

          <ol className="list-decimal pl-6 space-y-2">
            <li>Log in to your Orange Pe account using your credentials.</li>
            <li>Go to your account settings or profile page.</li>
            <li>Look for the &ldquo;Delete Account&rdquo; or a similar option.</li>
            <li>
              Follow the on-screen instructions to confirm the account deletion.
            </li>
            <li>
              Your account will be permanently deleted, and you&rsquo;ll receive
              a confirmation email.
            </li>
          </ol>

          <p>
            If you encounter any issues or need assistance, feel free to contact
            our support team at{' '}
            <a
              href="contact@grievance.in"
              className="text-orange underline hover:opacity-80"
            >
              orangepe.in
            </a>
            . Keep in mind that deleting your account will result in the loss of
            your order history and personalized settings. If you change your
            mind in the future, you&rsquo;ll need to create a new account to use
            Orange Pe again.
          </p>
        </div>
      </section>
    </div>
  );
}
