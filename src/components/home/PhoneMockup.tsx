import { PHONE_QUICK_ACTIONS, PHONE_TRANSACTIONS } from '../../data/homeData';
import { Icon } from '../common/Icon';

export function PhoneMockup() {
  return (
    <div className="relative flex justify-center pt-5">
      <div
        className="absolute w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] rounded-full border border-dashed border-purple/20 top-[60px] left-1/2 -translate-x-1/2 pointer-events-none"
        aria-hidden="true"
      />

      <div className="absolute z-[3] bg-white/[0.96] text-ink rounded-[16px] px-[11px] py-[9px] sm:px-[14px] sm:py-[12px] flex items-center gap-2.5 shadow-[0_20px_40px_-14px_rgba(70,30,190,0.35)] animate-bob top-[80px] -left-1.5 sm:top-[110px] sm:-left-2.5">
        <div className="w-9 h-9 rounded-[11px] flex items-center justify-center text-white bg-[#16A34A] shrink-0">
          <Icon name="check" className="w-[18px] h-[18px] stroke-[2.2]" />
        </div>
        <div>
          <b className="text-[13.5px] block leading-[1.2] font-head">
            Settlement done
          </b>
          <small className="text-[11.5px] text-muted block">
            Rent &middot; Priority tracked
          </small>
        </div>
      </div>

      <div
        className="absolute z-[3] bg-white/[0.96] text-ink rounded-[16px] px-[11px] py-[9px] sm:px-[14px] sm:py-[12px] flex items-center gap-2.5 shadow-[0_20px_40px_-14px_rgba(70,30,190,0.35)] animate-bob bottom-[150px] -right-1.5 sm:-right-3.5"
        style={{ animationDelay: '-2.5s' }}
      >
        <div className="w-9 h-9 rounded-[11px] flex items-center justify-center text-white bg-orange shrink-0">
          <Icon name="gift" className="w-[18px] h-[18px] stroke-[1.8]" />
        </div>
        <div>
          <b className="text-[13.5px] block leading-[1.2] font-head">
            Cashback earned
          </b>
          <small className="text-[11.5px] text-muted block">
            On eligible payment
          </small>
        </div>
      </div>

      <div className="w-[270px] h-[560px] sm:w-[300px] sm:h-[610px] rounded-[46px] bg-[#16131F] p-3 shadow-[0_50px_100px_-30px_rgba(255,69,0,0.35),inset_0_0_0_2px_rgba(255,255,255,0.08)] relative z-[2]">
        <div className="w-full h-full rounded-[36px] bg-[#F6F4FC] overflow-hidden text-ink relative">
          <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-24 h-[26px] bg-[#16131F] rounded-[20px] z-[3]" />

          <div className="bg-[linear-gradient(160deg,#FF5722,#D93800)] pt-[52px] px-[18px] pb-[70px] text-white relative">
            <div className="flex justify-between items-center">
              <div>
                <div className="text-[12px] opacity-80">Good morning,</div>
                <div className="font-head font-semibold text-[16px]">
                  Arjun &#128075;
                </div>
              </div>
              <div className="w-[34px] h-[34px] rounded-full bg-gradient-to-br from-orange-2 to-orange flex items-center justify-center font-bold text-[13px]">
                AK
              </div>
            </div>
          </div>

          <div className="-mt-[52px] mx-[14px] bg-white rounded-[20px] p-4 shadow-[0_16px_30px_-18px_rgba(30,10,90,0.5)] relative">
            <small className="text-muted text-[11px] font-semibold block">
              Orange Pe Wallet
            </small>
            <div className="font-head text-[24px] font-bold mt-0.5 mb-2.5">
              &#8377; 48,250.00
            </div>
            <div className="flex gap-2">
              <span className="flex-1 text-center text-[11px] font-bold py-2 rounded-[10px] bg-orange text-white">
                Pay Now
              </span>
              <span className="flex-1 text-center text-[11px] font-bold py-2 rounded-[10px] bg-purple-50 text-purple">
                History
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-[14px] px-[14px] pb-1.5">
            {PHONE_QUICK_ACTIONS.map((action) => (
              <div
                key={action.title}
                className={`relative overflow-hidden rounded-[16px] p-[10px_10px_11px] text-white flex flex-col gap-0.5 shadow-[0_10px_18px_-12px_rgba(30,10,90,0.6)] ${action.variant === 'edu'
                  ? 'bg-[linear-gradient(145deg,#FF6333,#C43000)]'
                  : action.variant === 'rent'
                    ? 'bg-[linear-gradient(145deg,#FFA14D,#F06A00)]'
                    : 'bg-[linear-gradient(145deg,#2A2448,#14111F)]'
                  }`}
              >
                <span
                  className="pointer-events-none absolute w-[60px] h-[60px] rounded-full bg-white/[0.14] -right-[22px] -top-[22px]"
                  aria-hidden="true"
                />
                <span
                  className={`w-[30px] h-[30px] rounded-[10px] flex items-center justify-center mb-2 ${action.variant === 'rew'
                    ? 'bg-[#FFB547]/[0.18] text-[#FFB547]'
                    : 'bg-white/20 text-white'
                    }`}
                >
                  <Icon name={action.icon} className="w-4 h-4 stroke-[2]" />
                </span>
                <b className="font-head text-[11.5px] font-semibold leading-[1.2]">
                  {action.title}
                </b>
                <small className="text-[8.5px] opacity-[0.78] leading-[1.25]">
                  {action.subtitle}
                </small>
              </div>
            ))}
          </div>

          <div className="px-[14px] py-2">
            <h5 className="font-head text-[12.5px] font-bold mx-0.5 mt-1 mb-2 flex justify-between items-center">
              Recent payments
              <span className="text-purple text-[10px] font-bold bg-purple-50 px-[9px] py-[3px] rounded-full">
                See all
              </span>
            </h5>
            <div className="bg-white rounded-[18px] px-3 py-0.5 shadow-[0_10px_24px_-16px_rgba(30,10,90,0.45)]">
              {PHONE_TRANSACTIONS.map((tx, idx) => (
                <div
                  key={tx.title}
                  className={`flex items-center gap-2.5 py-2.5 ${idx < PHONE_TRANSACTIONS.length - 1
                    ? 'border-b border-[#F0EDF8]'
                    : ''
                    }`}
                >
                  <span
                    className={`w-[34px] h-[34px] rounded-full flex items-center justify-center shrink-0 ${tx.iconVariant === 'orange'
                      ? 'bg-[linear-gradient(145deg,#FFF1E3,#FFE0C2)] text-orange'
                      : tx.iconVariant === 'gold'
                        ? 'bg-[linear-gradient(145deg,#FFF6E0,#FFE8B0)] text-[#D98A00]'
                        : 'bg-[linear-gradient(145deg,#FFEFE8,#FFDCD0)] text-purple'
                      }`}
                  >
                    <Icon name={tx.icon} className="w-4 h-4 stroke-[2]" />
                  </span>
                  <div>
                    <b className="text-[11.5px] block leading-[1.25]">
                      {tx.title}
                    </b>
                    <small className="text-[9.5px] text-muted block">
                      {tx.time}
                    </small>
                  </div>
                  <div className="ml-auto text-right">
                    <b className="font-head text-[11.5px] block leading-[1.25]">
                      {tx.amount}
                    </b>
                    <span
                      className={`inline-flex items-center gap-1 text-[9px] font-bold ${tx.isPending ? 'text-orange' : 'text-[#119B52]'
                        }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      {tx.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
