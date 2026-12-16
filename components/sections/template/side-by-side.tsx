import type React from "react"

import { plainText, slotText, type SiteCopy, type T } from "@/components/system/notion-text"
import { buttonClass } from "@/components/ui/button"
import { PROPS, type Kind } from "@/lib/notion/schema"

import { MarketingSection, SectionHead } from "../marketing"

/**
 * The template's claim, shown rather than told: a row in Notion on the left,
 * and the very thing it draws on this site on the right. It sits on
 * /features, the one page that describes the template. Every word is a slot
 * under `features.mirror.*`; the paired visuals are decoration (aria-hidden),
 * so a screen reader hears each pair's heading and its one-line caption, not
 * the mock-up twice.
 *
 * The headline pair is live: its right side reads the real `home.hero.title`
 * row, so the picture is the site, not a drawing of it. The post and plan
 * pairs are worded examples of the mechanism, like the rest of this page.
 */

type Props = { T: T; content: SiteCopy }

/** Notion's own names for the Kinds shown, held to the schema so a rename
 *  fails the type-check here, as it does in how-it-works.tsx. */
const COPY: Kind = "Site Copy"
const POST: Kind = "Post"
const PLAN: Kind = "Plan"

/** A tick drawn from two sides of a small box, as the "tick Published" step
 *  draws it (how-it-works.tsx): no icon, no emoji. */
function Tick() {
  return (
    <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-text bg-btn">
      <span className="h-[5px] w-[9px] -translate-y-px -rotate-45 border-b-2 border-l-2 border-btn-ink" />
    </span>
  )
}

/** The Notion side of a pair: a row as Notion shows it. Its Kind, its
 *  Published tick, and the one or two properties that matter, each named. */
function NotionRow({ kind, fields }: { kind: Kind; fields: { name: React.ReactNode; value: React.ReactNode }[] }) {
  return (
    <div className="rounded-card border border-line bg-panel p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-wash px-2.5 py-0.5 text-fine font-semibold text-ink">{kind}</span>
        <span className="flex items-center gap-1.5 text-fine text-sub">
          {PROPS.published}
          <Tick />
        </span>
      </div>
      <dl className="mt-3 space-y-2.5">
        {fields.map((field, i) => (
          <div key={i} className="grid grid-cols-[72px_minmax(0,1fr)] gap-3 border-t border-line pt-2.5 text-small">
            <dt className="font-semibold text-sub">{field.name}</dt>
            <dd className="min-w-0 break-words text-ink">{field.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

/** The browser chrome the site side sits in: three dots and an address, so
 *  the right card reads as "on your site", not another Notion card. */
function SiteFrame({ host, children }: { host: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-card border border-line-strong bg-page">
      <div className="flex items-center gap-2 border-b border-line bg-wash px-3 py-2">
        <span className="flex gap-1">
          <span className="h-2 w-2 rounded-full bg-line-strong" />
          <span className="h-2 w-2 rounded-full bg-line-strong" />
          <span className="h-2 w-2 rounded-full bg-line-strong" />
        </span>
        <span className="truncate text-fine text-sub">{host}</span>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </div>
  )
}

/** The connector between the two: a right arrow on a wide screen, turned to
 *  point down when the pair stacks on a phone. A character, not an icon. */
function Arrow() {
  return (
    <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-full border border-line bg-page text-lead text-sub max-sm:rotate-90">
      →
    </span>
  )
}

export function TemplateSideBySide({ T, content }: Props) {
  // the live homepage headline: the same row the home page reads, so the
  // right side of the first pair is the site itself
  const heroTitle = slotText(content, "home.hero.title", "everything you need, nothing you don't")

  const pairs: { key: string; label: React.ReactNode; caption: React.ReactNode; notion: React.ReactNode; site: React.ReactNode }[] = [
    {
      key: "headline",
      label: <T k="features.mirror.headline.label">a headline</T>,
      caption: <T k="features.mirror.headline.caption">A Site Copy row. Its Text is the words; this very headline reads that row.</T>,
      notion: (
        <NotionRow
          kind={COPY}
          fields={[
            { name: <T k="features.mirror.field.title">Title</T>, value: <span className="text-fine text-sub">{slotText(content, "features.mirror.headline.key", "home.hero.title")}</span> },
            { name: <T k="features.mirror.field.text">Text</T>, value: heroTitle },
          ]}
        />
      ),
      site: (
        <SiteFrame host={slotText(content, "features.mirror.headline.host", "your-site.example")}>
          <span className="title-slab block text-center text-head-m lowercase leading-tight text-heading">{heroTitle}</span>
        </SiteFrame>
      ),
    },
    {
      key: "post",
      label: <T k="features.mirror.post.label">a post</T>,
      caption: <T k="features.mirror.post.caption">A Post row, with its date and category. Tick Published and it is on the blog.</T>,
      notion: (
        <NotionRow
          kind={POST}
          fields={[
            { name: <T k="features.mirror.field.title">Title</T>, value: slotText(content, "features.mirror.post.title", "Introducing generic") },
            { name: <T k="features.mirror.field.category">Category</T>, value: slotText(content, "features.mirror.post.category", "News") },
          ]}
        />
      ),
      site: (
        <SiteFrame host={slotText(content, "features.mirror.post.host", "your-site.example/blog")}>
          <div className="space-y-3">
            <div className="aspect-[16/9] w-full rounded-block bg-wash" />
            <span className="inline-block rounded-full bg-wash px-2.5 py-0.5 text-fine font-semibold text-sub">{slotText(content, "features.mirror.post.category", "News")}</span>
            <span className="title-slab block text-head-s lowercase leading-tight text-heading">{slotText(content, "features.mirror.post.title", "Introducing generic")}</span>
            <span className="small-print block">{slotText(content, "features.mirror.post.date", "20 Nov 2026 · 3 min read")}</span>
          </div>
        </SiteFrame>
      ),
    },
    {
      key: "plan",
      label: <T k="features.mirror.plan.label">a plan</T>,
      caption: <T k="features.mirror.plan.caption">A Plan row, with its price and features. It draws the card on the pricing page.</T>,
      notion: (
        <NotionRow
          kind={PLAN}
          fields={[
            { name: <T k="features.mirror.field.title">Title</T>, value: slotText(content, "features.mirror.plan.name", "Standard") },
            { name: <T k="features.mirror.field.price">Price</T>, value: slotText(content, "features.mirror.plan.price", "0") },
          ]}
        />
      ),
      site: (
        <SiteFrame host={slotText(content, "features.mirror.plan.host", "your-site.example/pricing")}>
          <div className="space-y-2">
            <span className="eyebrow block text-fine">{slotText(content, "features.mirror.plan.name", "Standard")}</span>
            <p className="flex items-baseline gap-1.5">
              <span className="title-slab text-head-l text-heading">{slotText(content, "features.mirror.plan.display", "£0")}</span>
              <span className="text-small text-sub">{slotText(content, "features.mirror.plan.note", "forever")}</span>
            </p>
            <span className={`${buttonClass("accent")} mt-1 w-full`}>{slotText(content, "features.mirror.plan.cta", "Choose")}</span>
          </div>
        </SiteFrame>
      ),
    },
  ]

  return (
    <MarketingSection id="side-by-side" labelledBy="side-by-side-title">
      <SectionHead
        id="side-by-side-title"
        align="center"
        eyebrow={<T k="features.mirror.eyebrow">see it work</T>}
        title={<T k="features.mirror.title">the row, and the page it fills</T>}
        lede={
          <T k="features.mirror.lede">
            On the left, a row in Notion. On the right, the very thing it draws on this site. Change the row and the page follows, within a minute.
          </T>
        }
      />
      <ol className="arrive-each section-body space-y-8">
        {pairs.map((pair) => (
          <li key={pair.key} className="rounded-panel border border-line bg-card p-5 sm:p-7">
            <h3 className="title-slab text-head-s">{pair.label}</h3>
            <div aria-hidden="true" className="mt-4 grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
              <div>
                <p className="eyebrow mb-2 text-fine">
                  <T k="features.mirror.col.notion">In Notion</T>
                </p>
                {pair.notion}
              </div>
              <Arrow />
              <div>
                <p className="eyebrow mb-2 text-fine">
                  <T k="features.mirror.col.site">On your site</T>
                </p>
                {pair.site}
              </div>
            </div>
            <p className="mt-4 max-w-measure text-ui leading-relaxed text-sub">{pair.caption}</p>
          </li>
        ))}
      </ol>
    </MarketingSection>
  )
}
