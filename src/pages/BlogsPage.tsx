import { Link } from 'react-router-dom';
import { Icon } from '../components/common/Icon';
import { PageHero } from '../components/common/PageHero';
import { BLOG_POSTS } from '../data/blogData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const THUMB_GRADIENTS = {
  t1: 'bg-[linear-gradient(135deg,#FF5722,#D93800)]',
  t2: 'bg-[linear-gradient(135deg,#FF9A3D,#F05A00)]',
  t3: 'bg-[linear-gradient(135deg,#1B1730,#D93800)]',
  t4: 'bg-[linear-gradient(135deg,#FF4500,#FF7A00)]',
} as const;

export function BlogsPage() {
  useScrollReveal('blogs');

  return (
    <div className="animate-fade">
      <PageHero
        eyebrow="The Orange Pe Blog"
        title={
          <>
            Smarter Payment Insights for{' '}
            <span className="grad-text">Everyday Life</span>
          </>
        }
        description="Helpful guides, payment tips, updates, and practical information about education fee payments, rent payments, credit card usage, digital payments and rewards."
      />

      <section className="bg-bg-soft py-[80px] md:py-[110px]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-[700px] mb-14">
            <span className="inline-flex items-center gap-2 font-bold text-[13px] tracking-[0.12em] uppercase text-[#4A6B02] before:content-[''] before:w-[22px] before:h-[3px] before:rounded-[3px] before:bg-[#4A6B02]">
              Latest Articles
            </span>
            <h2 className="text-[clamp(32px,4vw,48px)] font-bold mt-3.5 mb-4">
              Explore the Latest Articles
            </h2>
            <p className="text-[17.5px] text-muted">
              Our goal is to help you better understand your payment options and
              navigate your payment journey with confidence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[26px]">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group bg-white border border-line rounded-[24px] overflow-hidden transition-[transform,box-shadow] duration-250 hover:-translate-y-1.5 hover:shadow-card flex flex-col"
              >
                <div
                  className={`h-[230px] relative overflow-hidden flex items-center justify-center ${post.image ? '' : THUMB_GRADIENTS[post.gradient]
                    }`}
                >
                  {post.image ? (
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-contain bg-white"
                    />
                  ) : (
                    <>
                      <span
                        className="pointer-events-none absolute w-[260px] h-[260px] rounded-full border border-white/[0.18]"
                        aria-hidden="true"
                      />
                      <span
                        className="pointer-events-none absolute w-[420px] h-[420px] rounded-full border border-white/10"
                        aria-hidden="true"
                      />
                      <div className="w-24 h-24 rounded-[28px] bg-white/[0.16] border border-white/30 flex items-center justify-center text-white backdrop-blur-[8px] relative z-[1]">
                        <Icon
                          name={post.icon}
                          className="w-11 h-11 stroke-[1.5]"
                        />
                      </div>
                    </>
                  )}
                </div>

                <div className="p-[26px_28px_30px] flex flex-col flex-1">
                  <div className="flex gap-3.5 items-center text-[13px] text-muted mb-3 flex-wrap">
                    <span className="bg-purple-50 text-purple font-bold px-[11px] py-[5px] rounded-full text-[12px]">
                      {post.cat}
                    </span>
                    <span>{post.read} read</span>
                  </div>
                  <h3 className="text-[22px] font-bold mb-2.5">
                    {post.title}
                  </h3>
                  <p className="text-muted text-[15px] flex-1">{post.desc}</p>
                  <span className="inline-flex gap-2 items-center font-bold text-purple mt-5 text-[15px]">
                    Read article
                    <Icon
                      name="arrow"
                      className="w-[18px] h-[18px] stroke-[1.8] transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
