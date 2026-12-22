import { useEffect } from 'react';
import { PageHero } from '../components/common/PageHero';

export function CancellationRefundPolicyPage() {
  useEffect(() => {
    document.title = 'Cancellation and Refund Policy | Orange Pe';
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
            Cancellation and <span className="grad-text">Refund Policy</span>
          </>
        }
        description="orangepe.in — Terms governing transaction cancellations, disputes, and refunds."
      />

      <section className="py-[60px] md:py-[85px]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 text-ink-2 text-[16px] leading-[1.75] space-y-6">
          <p>
            If a User has initiated a Transaction, the User cannot cancel the
            same once the Transaction has been initiated/ processed.
          </p>
          <p>
            User is solely responsible to add the Payee bank account details on
            the Application and the User must ensure that the details entered in
            respect of the account name, account number, IFSC code, etc are
            correct. Orange Pe shall not be liable to check or validate the account
            details on behalf of the User. The User acknowledges that in case
            the User enters incorrect bank details, Orange Pe will not be
            responsible/liable to refund any amount to the User whatsoever.
            Orange Pe, the Service Providers and the Acquiring Banks will not be
            responsible in case the User initiates a wrong/incorrect
            transaction. Users shall have very well understood and acknowledge
            that payments when made into a bank account of the Payee are
            irreversible as the same falls under the personal jurisdiction of
            the said Person.
          </p>
          <p>
            The User can raise a dispute/query in respect of a particular
            Transaction within a period of 3 (three) hours after initiation of
            such Transaction. Any dispute/query raised after 3 (three) hours
            will not be considered valid by Orange Pe and Orange Pe will not be liable
            to refund any money in such a scenario.
          </p>
          <p>
            In case the User claims a refund after the Transaction is settled,
            the User expressly agrees that such transactions cannot be rolled
            back and hence covenants to resolve this transaction with the Payee
            offline and inform Orange Pe on such resolution.
          </p>
          <p>
            There shall be NO REFUNDS or REVERSAL of any kind for successfully
            initiated/processed Transactions; even where such transaction is
            effected or executed on account of any default or negligence of the
            User.
          </p>
          <p>
            However, the User shall be fully refunded for any kind of debits on
            account of technical failure on the Application. In such a case, the
            User shall be refunded the entire amount, including the Convenience
            Fee (if any), without any demur into his account within 7 (seven) to
            10 (ten) working days.
          </p>
          <p>
            All refunds to the Users shall not entail any Chargeback of
            Convenience Fee and related taxes.
          </p>
          <p>
            In case of User violating any terms of the Terms of Service, Orange Pe
            reserves the right to hold back any payment which it feels as
            suspicious or invalid unless completely validated.
          </p>
        </div>
      </section>
    </div>
  );
}
