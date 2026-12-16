import type React from "react"

import { siteName, slotText, type SiteCopy, type T } from "@/components/system/notion-text"
import { buttonClass } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { type IconName } from "@/lib/icons"
import { PROPS, type Kind } from "@/lib/notion/schema"

import { MarketingSection, SectionHead } from "../marketing"

/**
 * The template's claim, shown rather than told: a page in Notion on the left,
 * and the very thing it draws on this site on the right. It sits on
 * /features, the one page that describes the template.
 *
 * The left side is a faithful picture of Notion's own interface — a database
 * row opened as a page, as Notion draws it: its icon above the title, then
 * its properties, each with its grey type-icon and the schema's real name,
 * with selects as Notion's pastel pills and Published as Notion's blue
 * checkbox. It is set in Notion's own light colours and UI font
 * (`[data-notion]` in app/globals.css): a depiction, the same in every look,
 * like the brand-colour swatches in the services' picture, so a reader knows
 * it for Notion at a glance. The right side is the very thing that page draws,
 * in a browser frame and in the site's own look.
 *
 * The pairs use the demo's own content, so the two sides are a real Notion
 * page and the real page it fills: the live headline (reading the actual
 * `home.hero.title` row on both sides, with the whole homepage hero beside
 * it), the "Why Dogs Are Good" post, and a pricing plan.
 *
 * Every editorial word is a slot (`features.mirror.*`, and the homepage's own
 * `home.*` for the hero); a property's name is Notion's own, from the schema
 * (PROPS), as how-it-works.tsx shows them, so what is printed is the
 * database's real column. The browser frame's address stays a generic
 * placeholder, never the demo's: the site never prints DEMO_URL (lib/site.ts).
 * The paired visuals are decoration (aria-hidden), so a screen reader hears
 * each pair's heading and its one-line caption, not the mock-up twice.
 */

type Props = { T: T; content: SiteCopy }
type Tone = "blue" | "orange" | "green" | "gray" | "red"

/** Notion's own names for the Kinds shown, held to the schema so a rename
 *  fails the type-check here, as it does in how-it-works.tsx. */
const COPY: Kind = "Site Copy"
const PLAN: Kind = "Plan"

/** A property as Notion lays it out in an opened page: its grey type-icon and
 *  name on the left, its value on the right. */
function Prop({ icon, name, children }: { icon: IconName; name: string; children: React.ReactNode }) {
  return (
    <div className="n-ui-prop py-2 text-small">
      <span className="n-ui-name">
        <Icon name={icon} />
        {name}
      </span>
      <span className="n-ui-val truncate">{children}</span>
    </div>
  )
}

/** A Notion select or multi-select value: its pastel pill. */
function Tag({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return (
    <span className="n-ui-tag text-fine" data-tone={tone}>
      {children}
    </span>
  )
}

/** The ticked Published checkbox, Notion's blue box with a white tick. */
function Published() {
  return (
    <Prop icon="check-circle" name={PROPS.published}>
      <span className="n-ui-check" data-on />
    </Prop>
  )
}

/** The Notion side: a database row opened as a page, as Notion draws it — its
 *  icon above the title, then its properties. */
function NotionPage({ icon, tone, title, children }: { icon: IconName; tone?: Tone; title: React.ReactNode; children: React.ReactNode }) {
  return (
    <div data-notion className="rounded-card border p-4 sm:p-5">
      <div className="n-ui-head">
        <span className="n-ui-icon" data-tone={tone}>
          <Icon name={icon} />
        </span>
        <span className="n-ui-title block truncate text-lead">{title}</span>
      </div>
      <div className="n-ui-rows mt-3">{children}</div>
    </div>
  )
}

/** The browser chrome the site side sits in: three dots and an address, so
 *  the right card reads as "on your site", not another Notion card. The
 *  address is a generic placeholder; the site never prints the demo's. */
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
  // the live homepage headline: the same row the home page reads, so both the
  // Text value on the left and the whole hero on the right are the site itself
  const heroTitle = slotText(content, "home.hero.title", "everything you need, nothing you don't")

  const pairs: { key: string; label: React.ReactNode; caption: React.ReactNode; notion: React.ReactNode; site: React.ReactNode }[] = [
    {
      key: "headline",
      label: <T k="features.mirror.headline.label">a headline</T>,
      caption: <T k="features.mirror.headline.caption">A Site Copy row. Its Text is the words; this very headline reads that row.</T>,
      notion: (
        <NotionPage icon="note-pencil" tone="blue" title={slotText(content, "features.mirror.headline.key", "home.hero.title")}>
          <Prop icon="tag" name={PROPS.kind}>
            <Tag tone="blue">{COPY}</Tag>
          </Prop>
          <Published />
          <Prop icon="file-text" name={PROPS.text}>
            {heroTitle}
          </Prop>
        </NotionPage>
      ),
      // the whole homepage hero, as the home page draws it, from the same slots
      site: (
        <SiteFrame host={slotText(content, "features.mirror.headline.host", "your-site.example")}>
          <div className="space-y-2.5 text-center">
            <p className="title-slab text-head-s leading-none">{siteName(content)}</p>
            <p className="eyebrow text-fine">{slotText(content, "home.hero.eyebrow", "generic, on purpose")}</p>
            <span className="title-slab block text-head-m lowercase leading-tight text-heading">{heroTitle}</span>
            <p className="mx-auto max-w-measure text-small leading-relaxed text-sub">
              {slotText(content, "home.lead", "Plain products with plain labels, and plain plans to go with them.")}
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-1">
              <span className={buttonClass("accent")}>{slotText(content, "home.cta.shop", "Shop the shelf")}</span>
              <span className={buttonClass("secondary")}>{slotText(content, "home.cta.plans", "See the plans")}</span>
            </div>
            <p className="small-print">{slotText(content, "home.cta.note", "No small print. We checked.")}</p>
          </div>
        </SiteFrame>
      ),
    },
    {
      key: "post",
      label: <T k="features.mirror.post.label">a post</T>,
      caption: <T k="features.mirror.post.caption">A Post row, with its category, tags and date. Tick Published and it is on the blog.</T>,
      notion: (
        <NotionPage icon="dog" title={slotText(content, "features.mirror.post.title", "Why Dogs Are Good")}>
          <Published />
          <Prop icon="tag" name={PROPS.category}>
            <Tag tone="red">{slotText(content, "features.mirror.post.category", "News")}</Tag>
          </Prop>
          <Prop icon="tag" name={PROPS.tags}>
            <Tag tone="green">{slotText(content, "features.mirror.post.tag", "Business")}</Tag>
          </Prop>
        </NotionPage>
      ),
      site: (
        <SiteFrame host={slotText(content, "features.mirror.post.host", "your-site.example/blog/why-dogs-are-good")}>
          <div className="space-y-3">
            <div className="aspect-[16/9] w-full rounded-block bg-wash" />
            <span className="inline-block rounded-full bg-wash px-2.5 py-0.5 text-fine font-semibold text-sub">{slotText(content, "features.mirror.post.category", "News")}</span>
            <span className="title-slab block text-head-s lowercase leading-tight text-heading">{slotText(content, "features.mirror.post.title", "Why Dogs Are Good")}</span>
            <span className="small-print block">{slotText(content, "features.mirror.post.date", "16 Dec 2026 · 5 min read")}</span>
          </div>
        </SiteFrame>
      ),
    },
    {
      key: "plan",
      label: <T k="features.mirror.plan.label">a plan</T>,
      caption: <T k="features.mirror.plan.caption">A Plan row, with its price and features. It draws the card on the pricing page.</T>,
      notion: (
        <NotionPage icon="currency-gbp" tone="green" title={slotText(content, "features.mirror.plan.name", "Standard")}>
          <Prop icon="tag" name={PROPS.kind}>
            <Tag tone="green">{PLAN}</Tag>
          </Prop>
          <Published />
          <Prop icon="currency-gbp" name={PROPS.price}>
            {slotText(content, "features.mirror.plan.price", "0")}
          </Prop>
        </NotionPage>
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
            On the left, a page in Notion. On the right, the very thing it draws on this site. Change the page and the site follows, within a minute.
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
