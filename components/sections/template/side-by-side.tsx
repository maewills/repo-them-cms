import type React from "react"

import { slotText, type SiteCopy, type T } from "@/components/system/notion-text"
import { Icon } from "@/components/ui/icon"
import { type IconName } from "@/lib/icons"
import { PROPS, type Kind } from "@/lib/notion/schema"

import { MarketingSection, SectionHead } from "../marketing"

/**
 * The template's claim, shown rather than told: a row in Notion on the left,
 * and the very thing it draws on this site on the right. It sits on
 * /features, the one page that describes the template.
 *
 * The left side is a faithful picture of Notion's own interface — a database
 * row opened as a page: its icon and title, then its properties, a Kind and
 * a Category as Notion's pastel select pills, Published as Notion's blue
 * checkbox, Text and Price as plain values, each with its grey type-icon and
 * name. It is drawn in Notion's own light colours (`[data-notion]` in
 * app/globals.css), the same in every look, so a reader knows it for Notion
 * at a glance. The right side is the very thing that row draws, in a browser
 * frame and in the site's own look.
 *
 * Every editorial word is a slot under `features.mirror.*`; a property's name
 * is Notion's own, from the schema (PROPS), as how-it-works.tsx shows them,
 * so what is printed here is the database's real column, not a renamable
 * label. The paired visuals are decoration (aria-hidden), so a screen reader
 * hears each pair's heading and its one-line caption, not the mock-up twice.
 *
 * The headline pair is live: its Text value and the right side both read the
 * real `home.hero.title` row, so the picture is the site, not a drawing of
 * it. The post and plan pairs are worded examples of the mechanism, like the
 * rest of this page.
 */

type Props = { T: T; content: SiteCopy }
type Tone = "blue" | "orange" | "green" | "gray"

/** Notion's own names for the Kinds shown, held to the schema so a rename
 *  fails the type-check here, as it does in how-it-works.tsx. */
const COPY: Kind = "Site Copy"
const POST: Kind = "Post"
const PLAN: Kind = "Plan"

/** A property as Notion lays it out in an opened row: its grey type-icon and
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

/** A Notion select value: its pastel pill. */
function Tag({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return (
    <span className="n-ui-tag text-fine" data-tone={tone}>
      {children}
    </span>
  )
}

/**
 * The Notion side: a database row opened as a page, as Notion draws it. Its
 * icon and title, then its properties. Always a ticked Published checkbox,
 * since the right side shows what a ticked row makes.
 */
function NotionRow({ kind, tone, title, children }: { kind: Kind; tone: Tone; title: React.ReactNode; children: React.ReactNode }) {
  return (
    <div data-notion className="rounded-card border p-4 sm:p-5">
      <div className="n-ui-head">
        <span className="n-ui-icon" data-tone={tone}>
          <Icon name="file-text" />
        </span>
        <span className="n-ui-title text-lead truncate">{title}</span>
      </div>
      <div className="n-ui-rows mt-3">
        <Prop icon="tag" name={PROPS.kind}>
          <Tag tone={tone}>{kind}</Tag>
        </Prop>
        <Prop icon="check-circle" name={PROPS.published}>
          <span className="n-ui-check" data-on />
        </Prop>
        {children}
      </div>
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
  // the live homepage headline: the same row the home page reads, so both the
  // Text value on the left and the whole right side are the site itself
  const heroTitle = slotText(content, "home.hero.title", "everything you need, nothing you don't")

  const pairs: { key: string; label: React.ReactNode; caption: React.ReactNode; notion: React.ReactNode; site: React.ReactNode }[] = [
    {
      key: "headline",
      label: <T k="features.mirror.headline.label">a headline</T>,
      caption: <T k="features.mirror.headline.caption">A Site Copy row. Its Text is the words; this very headline reads that row.</T>,
      notion: (
        <NotionRow kind={COPY} tone="blue" title={slotText(content, "features.mirror.headline.key", "home.hero.title")}>
          <Prop icon="note-pencil" name={PROPS.text}>
            {heroTitle}
          </Prop>
        </NotionRow>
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
        <NotionRow kind={POST} tone="orange" title={slotText(content, "features.mirror.post.title", "Introducing generic")}>
          <Prop icon="tag" name={PROPS.category}>
            <Tag tone="gray">{slotText(content, "features.mirror.post.category", "News")}</Tag>
          </Prop>
        </NotionRow>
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
        <NotionRow kind={PLAN} tone="green" title={slotText(content, "features.mirror.plan.name", "Standard")}>
          <Prop icon="currency-gbp" name={PROPS.price}>
            {slotText(content, "features.mirror.plan.price", "0")}
          </Prop>
        </NotionRow>
      ),
      site: (
        <SiteFrame host={slotText(content, "features.mirror.plan.host", "your-site.example/pricing")}>
          <div className="space-y-2">
            <span className="eyebrow block text-fine">{slotText(content, "features.mirror.plan.name", "Standard")}</span>
            <p className="flex items-baseline gap-1.5">
              <span className="title-slab text-head-l text-heading">{slotText(content, "features.mirror.plan.display", "£0")}</span>
              <span className="text-small text-sub">{slotText(content, "features.mirror.plan.note", "forever")}</span>
            </p>
            <span className="eyebrow block text-fine text-accent">{slotText(content, "features.mirror.plan.cta", "Choose")}</span>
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
