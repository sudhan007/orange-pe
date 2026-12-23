import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Icon } from '../components/common/Icon';
import { BLOG_POSTS } from '../data/blogData';

interface ArticlePageProps {
  onScrollTo: (targetId: string, pagePath?: string) => void;
}

export function ArticlePage({ onScrollTo }: ArticlePageProps) {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  useEffect(() => {
    if (post) {
      document.title = `${post.title} | Orange Pe`;
    }
    return () => {
      document.title = 'Orange Pe – Pay Smart. Stay Secure.';
    };
  }, [post]);

  if (!post) {
    return <Navigate to="/blogs" replace />;
  }

  return (
    <div className="animate-fade">
      <div className="bg-night text-white relative overflow-hidden pt-[120px] md:pt-[150px] pb-[70px]">
        <div
          className="pointer-events-none absolute w-[620px] h-[620px] rounded-full blur-[90px] bg-purple/[0.55] -top-[220px] -left-[160px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute w-[480px] h-[480px] rounded-full blur-[90px] bg-orange/[0.32] -bottom-[200px] -right-[120px]"
          aria-hidden="true"
        />

        <div className="max-w-[860px] mx-auto px-4 sm:px-6 relative z-[2]">
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white font-semibold text-[14.5px] mb-[26px] transition-colors"
          >
            <Icon
              name="arrow"
              className="w-[18px] h-[18px] stroke-[1.8] rotate-180"
            />
            Back to blog
          </Link>

          <div>
            <span className="inline-flex items-center gap-2 font-bold text-[13px] tracking-[0.12em] uppercase text-[#8DB600] before:content-[''] before:w-[22px] before:h-[3px] before:rounded-[3px] before:bg-[#8DB600]">
              {post.cat}
            </span>
          </div>

          <h1 className="text-[clamp(32px,4.6vw,54px)] font-bold mt-4 mb-[18px]">
            {post.title}
          </h1>
          <p className="text-white/70 text-[18px]">{post.desc}</p>
        </div>
      </div>

      <article className="max-w-[760px] mx-auto px-4 sm:px-6 pt-[50px] sm:pt-[70px] pb-[70px]">
        {post.blocks.map((block, idx) => {
          switch (block.type) {
            case 'h2':
              return (
                <h2
                  key={idx}
                  className={`text-[27px] font-bold mb-3.5 ${idx === 0 ? 'mt-0' : 'mt-11'
                    }`}
                >
                  {block.text}
                </h2>
              );
            case 'p':
              return (
                <p
                  key={idx}
                  className="text-[17.5px] text-ink-2 mb-4 leading-[1.75]"
                >
                  {block.text}
                </p>
              );
            case 'ul':
              return (
                <ul key={idx} className="mb-5 flex flex-col gap-2.5">
                  {block.items.map((item, itemIdx) => (
                    <li
                      key={itemIdx}
                      className="relative py-3.5 pr-[18px] pl-[52px] bg-bg-soft rounded-[14px] text-[16.5px] text-ink-2"
                    >
                      <span
                        className="absolute left-5 top-[22px] w-2.5 h-2.5 rounded-[3px] bg-orange rotate-45"
                        aria-hidden="true"
                      />
                      {item.bold && <b className="text-ink">{item.bold} </b>}
                      {item.text.startsWith('https://') ||
                        item.text.startsWith('http://') ? (
                        <a
                          href={item.text}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-purple underline hover:opacity-80 break-all"
                        >
                          {item.text}
                        </a>
                      ) : (
                        item.text
                      )}
                    </li>
                  ))}
                </ul>
              );
            case 'ol':
              return (
                <ol key={idx} className="mb-5 flex flex-col gap-2.5">
                  {block.items.map((item, itemIdx) => (
                    <li
                      key={itemIdx}
                      className="relative py-3.5 pr-[18px] pl-[52px] bg-bg-soft rounded-[14px] text-[16.5px] text-ink-2"
                    >
                      <span className="absolute left-3.5 top-[13px] w-[26px] h-[26px] rounded-full bg-purple text-white font-bold text-[13px] flex items-center justify-center font-head">
                        {itemIdx + 1}
                      </span>
                      {item}
                    </li>
                  ))}
                </ol>
              );
            case 'callout':
              return (
                <div
                  key={idx}
                  className="border-l-4 border-orange bg-orange-50 px-6 py-5 rounded-r-[16px] my-7 text-[16.5px] text-ink-2"
                >
                  {block.before}
                  <b className="text-ink">{block.bold}</b>
                  {block.after}
                </div>
              );
          }
        })}

        <div className="mt-[50px] bg-[linear-gradient(120deg,#D93800,#FF4500_60%,#FF6333)] text-white rounded-[24px] p-7 sm:p-9 flex justify-between items-center gap-5 flex-wrap">
          <div>
            <h3 className="text-[24px] font-bold">{post.cta}</h3>
            <p className="text-white/75 mt-1.5 text-[15px]">
              Pay Smart. Stay Secure. Earn More.
            </p>
          </div>
          {/* <a
            href="#download"
            onClick={(e) => {
              e.preventDefault();
              onScrollTo('download', '/');
            }}
            className="inline-flex items-center gap-2.5 font-bold text-[15px] px-6 py-3.5 rounded-[14px] bg-gradient-to-br from-orange-2 to-orange text-white shadow-[0_12px_30px_-10px_rgba(255,122,0,0.7)] transition-transform duration-200 hover:-translate-y-0.5"
          >
            Get the App
            <Icon name="arrow" className="w-5 h-5 stroke-[1.8]" />
          </a> */}
        </div>
      </article>
    </div>
  );
}
