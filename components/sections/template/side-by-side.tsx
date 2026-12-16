import type React from "react"

import { siteName, slotText, type SiteCopy, type T } from "@/components/system/notion-text"
import { buttonClass } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { PropertyRow, Tag } from "@/components/ui/page"
import { KINDS, PROPS } from "@/lib/notion/schema"

import { MarketingSection, SectionHead } from "../marketing"

/**
 * The template's claim, shown rather than told: the thing in Notion on the
 * left, the very thing it draws on this site on the right, and a coloured wire
 * from each part to where it lands. It sits on /features, the one page that
 * describes the template. Two examples, so the whole story is told: a handful
 * of Site Copy rows that fill the homepage (the words of the site), and a Post
 * opened as a page that becomes its own post page (a row, with a page of its
 * own).
 *
 * Both halves of each are a faithful picture: the left is Notion's own
 * interface (its database view and its page view, in Notion's light colours
 * and UI font, `[data-notion]` in app/globals.css — a depiction, the same in
 * every look, like the brand-colour swatches in the services' picture), and
 * the right is the page the content fills, in a browser frame and the site's
 * own look. Each row or property carries a colour, and the field it feeds on
 * the right carries the same; on a wide screen a dashed connector is drawn
 * between them.
 *
 * The homepage half reads the real homepage slots (`site.name`, `home.hero.*`,
 * `home.lead`, `home.cta.*`), so it is the live site, not a drawing of it. A
 * post is a row, not a slot, so the blog half is a depiction worded by
 * `features.mirror.post.*` slots — editorial words, like the rest of this
 * section. Property and Kind names are the schema's own (PROPS, KINDS). The
 * browser address is a generic placeholder: the site never prints DEMO_URL
 * (lib/site.ts). The whole diagram is decoration (aria-hidden), so a screen
 * reader hears the headings and the one-line caption, not the mock-up.
 */

type Props = { T: T; content: SiteCopy }
type Wire = "orange" | "red" | "purple" | "green" | "teal" | "pink"

/** Notion's own names for the Kinds below, held to the schema. */
const SITE_COPY = KINDS[0] // "Site Copy"

/**
 * One Site Copy row, and the homepage field it feeds, share a wire's colour.
 * `key` is the row's Title in the grid — the slot's own name, a fixed
 * identifier (a database column name, like PROPS/KINDS, not editable copy, so
 * it is drawn from code and allowlisted in every-word, which is why the panel
 * is never blank on a connected site). The Text column is the live value the
 * key names, read with the real slot, so the grid is the running site; its
 * fallback is the homepage's own wording for the unconnected starter site.
 * `site.name` is read with siteName, so its fallback is unused.
 */
const ROWS: { wire: Wire; key: string; fallback: string }[] = [
  { wire: "orange", key: "site.name", fallback: "repo them" },
  { wire: "red", key: "home.hero.eyebrow", fallback: "generic, on purpose" },
  { wire: "purple", key: "home.hero.title", fallback: "everything you need, nothing you don't" },
  { wire: "green", key: "home.lead", fallback: "Plain products with plain labels, and plain plans to go with them." },
  { wire: "teal", key: "home.cta.shop", fallback: "Shop the shelf" },
  { wire: "pink", key: "home.cta.plans", fallback: "See the plans" },
]

/** The database's own column names and the grid's view tabs: fixed words, the
 *  Notion UI's own, drawn from code and allowlisted in every-word (like the
 *  Kind and property names), so the grid reads the same on every site. */
const GRID = { everything: "Everything", byKind: "By Kind", byCategory: "By Category", newRow: "New", status: "Status", published: "Published" }

/**
 * The blog half depicts one fixed post — the demo's "Why Dogs Are Good" — to
 * show how a Post row becomes its own page. Like the grid's column names, this
 * is a FIXED depiction, drawn from code (not editable slots) and allowlisted in
 * every-word. It was slots once (`features.mirror.post.*`), but a connected site
 * reads the slot's Notion value over the code's, so a copy whose rows still said
 * the old placeholder showed that, not this post, and a blank row showed
 * nothing: the picture must read the same on every deployment, so it is code.
 * The grid depicts the Notion UI for the Status/check cells; here n-ui-* draw
 * Notion's page view, and PropertyRow/Tag the site's rendered post.
 */
const POST = {
  title: "Why Dogs Are Good",
  slug: "/why-dogs-are-good",
  description: "Wondering why dogs are good? In this ultimate guide, we dive into 7 paw-sitive reasons dogs are good. Number 4 will shock you. Read on!",
  date: "28 November 2026",
  meta: "28 November 2026 · 2 min read",
  author: "Jo Regular",
  initials: "JR",
  category: "News",
  tags: "Business",
  viewDetails: "View details",
  discussions: "Discussions",
  comment: "Add a comment…",
  readingTime: "Reading time: 5 minutes.",
  body: "In today's fast-paced world, have you ever stopped to ask yourself: why are dogs good? Whether you're a seasoned dog owner or a curious newcomer, this post is for you. Grab a cup of coffee, get comfortable, and let's dive in.",
  heading: "Introduction: The Paws-itive Truth",
  body2: "Let's be honest. We've all been there. You're scrolling on your phone at 2 a.m., and suddenly a dog appears on your screen. Your heart melts. You smile.",
}

/** The browser chrome the site side sits in. The address is a generic
 *  placeholder; the site never prints the demo's. */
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
      <div className="p-5 sm:p-7">{children}</div>
    </div>
  )
}

/** A field on the rendered page a wire points to: a soft colour tab on its
 *  leading edge, so the mapping reads even where a connector cannot. */
function Target({ wire, className = "", children }: { wire: Wire; className?: string; children: React.ReactNode }) {
  return (
    <span data-wire={wire} className={`map-target ${className}`.trim()}>
      {children}
    </span>
  )
}

/**
 * The connectors for one example, drawn only on a wide screen (lg): one dashed
 * curve per wire, from the right edge of the Notion panel to the field it feeds
 * on the right. The box is a 0–100 grid (`preserveAspectRatio="none"`), so the
 * ends are placed as percentages of the diagram; the stroke keeps one width
 * whatever the scale. The coordinates are tuned to the lg layout below.
 */
function Wires({ lines, x1 }: { lines: { wire: Wire; y1: number; x2: number; y2: number }[]; x1: number }) {
  return (
    <svg className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {lines.map(({ wire, y1, x2, y2 }) => {
        const mid = (x1 + x2) / 2
        return <path key={wire} data-wire={wire} className="wire-line" d={`M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}`} />
      })}
    </svg>
  )
}

/** Homepage half: the Site Copy database on the left, the homepage it draws on
 *  the right. Wires tuned to the lg layout. */
const SITE_X1 = 53.4
const SITE_LINES: { wire: Wire; y1: number; x2: number; y2: number }[] = [
  { wire: "orange", y1: 36.2, x2: 74.7, y2: 20.4 },
  { wire: "red", y1: 45.3, x2: 73.9, y2: 30.4 },
  { wire: "purple", y1: 54.5, x2: 61.4, y2: 45.2 },
  { wire: "green", y1: 63.7, x2: 61.4, y2: 63.3 },
  { wire: "teal", y1: 72.9, x2: 68.0, y2: 79.0 },
  { wire: "pink", y1: 82.1, x2: 80.0, y2: 79.0 },
]

function HomepageMap({ T, content }: Props) {
  const value = (key: string, fallback: string) => slotText(content, key, fallback)
  return (
    <div>
      <p className="eyebrow mb-4 text-fine text-sub">
        <T k="features.mirror.site.label">site copy, every word a row</T>
      </p>
      <div className="relative">
        <div className="grid items-center gap-6 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          {/* the Notion database, in its table ("Everything") view */}
          <div data-notion aria-hidden="true" className="overflow-hidden rounded-card border p-4 sm:p-5">
            <div className="n-grid-bar text-fine">
              <span className="n-grid-tab" data-active>
                <Icon name="grid-four" />
                {GRID.everything}
              </span>
              <span className="n-grid-tab">{GRID.byKind}</span>
              <span className="n-grid-tab">{GRID.byCategory}</span>
              <span className="n-grid-tools">
                <Icon name="magnifying-glass" />
                <span className="n-grid-new">{GRID.newRow}</span>
              </span>
            </div>
            <div className="n-grid-head mt-3 text-fine">
              <span />
              <span className="n-grid-colname">
                <Icon name="grid-four" />
                {PROPS.kind}
              </span>
              <span className="n-grid-colname n-grid-order" aria-hidden="true">
                #
              </span>
              <span className="n-grid-colname">Aa {PROPS.title}</span>
              <span className="n-grid-colname">
                <Icon name="file-text" />
                {PROPS.text}
              </span>
              <span className="n-grid-colname">
                <Icon name="check-circle" />
              </span>
              <span className="n-grid-colname">
                <Icon name="circle-half" />
                {GRID.status}
              </span>
            </div>
            <div className="n-grid-rows mt-1 text-small">
              {ROWS.map((row) => (
                <div key={row.wire} data-wire={row.wire} className="n-grid-row">
                  <span className="n-grid-wire" />
                  <span className="n-ui-tag text-fine" data-tone="gray">
                    {SITE_COPY}
                  </span>
                  <span className="n-grid-order text-fine" />
                  <span className="n-grid-cell n-grid-title">
                    <Icon name="file-text" />
                    <span className="truncate">{row.key}</span>
                  </span>
                  <span className="n-grid-text truncate">{row.key === "site.name" ? siteName(content) : value(row.key, row.fallback)}</span>
                  <span className="n-ui-check" data-on />
                  <span className="n-status text-fine">{GRID.published}</span>
                </div>
              ))}
            </div>
          </div>

          {/* the homepage those rows draw */}
          <SiteFrame host={value("features.mirror.headline.host", "your-site.example")}>
            <div aria-hidden="true" className="space-y-2.5 text-center">
              <div>
                <Target wire="orange" className="title-slab inline-block text-head-s leading-none">
                  {siteName(content)}
                </Target>
              </div>
              <div>
                <Target wire="red" className="eyebrow inline-block text-fine">
                  {value("home.hero.eyebrow", "generic, on purpose")}
                </Target>
              </div>
              <div>
                <Target wire="purple" className="title-slab inline-block text-head-m lowercase leading-tight text-heading">
                  {value("home.hero.title", "everything you need, nothing you don't")}
                </Target>
              </div>
              <div>
                <Target wire="green" className="mx-auto inline-block max-w-measure text-small leading-relaxed text-sub">
                  {value("home.lead", "Plain products with plain labels, and plain plans to go with them.")}
                </Target>
              </div>
              <div className="flex flex-wrap justify-center gap-2 pt-1">
                <Target wire="teal" className={buttonClass("accent")}>
                  {value("home.cta.shop", "Shop the shelf")}
                </Target>
                <Target wire="pink" className={buttonClass("secondary")}>
                  {value("home.cta.plans", "See the plans")}
                </Target>
              </div>
              <p className="small-print">{value("home.cta.note", "No small print. We checked.")}</p>
            </div>
          </SiteFrame>
        </div>
        <Wires lines={SITE_LINES} x1={SITE_X1} />
      </div>
    </div>
  )
}

/** Blog half: a Post opened as a page in Notion on the left, the post page it
 *  becomes on the right. The post is the fixed "Why Dogs Are Good" depiction
 *  (POST, drawn from code). Each mapped property carries a wire to its rendered
 *  spot; the Published tick (the gate) and the Slug (the URL) have none. */
const POST_X1 = 45.9
const POST_LINES: { wire: Wire; y1: number; x2: number; y2: number }[] = [
  { wire: "purple", y1: 10.0, x2: 56.5, y2: 17.3 },
  { wire: "teal", y1: 30.7, x2: 56.5, y2: 37.2 },
  { wire: "green", y1: 35.2, x2: 56.5, y2: 43.0 },
  { wire: "orange", y1: 38.9, x2: 56.5, y2: 48.9 },
  { wire: "red", y1: 42.6, x2: 56.5, y2: 54.7 },
  { wire: "pink", y1: 64.2, x2: 56.5, y2: 72.6 },
]

function BlogMap({ T, content }: Props) {
  // Only the browser-chrome address is a slot (seeded, so it reads the running
  // site's host); the post itself is the fixed POST depiction, drawn from code.
  const host = slotText(content, "features.mirror.post.host", "your-site.example/blog/why-dogs-are-good")
  return (
    <div>
      <p className="eyebrow mb-4 text-fine text-sub">
        <T k="features.mirror.post.label">a post, a page of its own</T>
      </p>
      <div className="relative">
        <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-24">
          {/* the Post, opened as a page in Notion */}
          <div data-notion aria-hidden="true" className="rounded-card border p-4 sm:p-5">
            <div className="n-ui-head">
              <span className="n-ui-icon">
                <Icon name="dog" />
              </span>
              <span data-wire="purple" className="map-target n-ui-title mt-2 block text-head-s">
                {POST.title}
              </span>
            </div>
            <p className="n-view-details mt-1 text-fine">{POST.viewDetails}</p>
            <div className="n-ui-rows mt-3">
              <div className="n-ui-prop">
                <span className="n-ui-name text-fine">
                  <Icon name="check-circle" />
                  {PROPS.published}
                </span>
                <span className="n-ui-val">
                  <span className="n-ui-check" data-green data-on />
                </span>
              </div>
              <div className="n-ui-prop">
                <span className="n-ui-name text-fine">
                  <Icon name="file-text" />
                  {PROPS.slug}
                </span>
                <span className="n-ui-val truncate text-small">{POST.slug}</span>
              </div>
              <div className="n-ui-prop">
                <span className="n-ui-name text-fine">
                  <Icon name="file-text" />
                  {PROPS.description}
                </span>
                <span className="n-ui-val truncate text-small">{POST.description}</span>
              </div>
              <div data-wire="teal" className="map-target n-ui-prop">
                <span className="n-ui-name text-fine">
                  <Icon name="calendar-blank" />
                  {PROPS.publishedDate}
                </span>
                <span className="n-ui-val text-small">{POST.date}</span>
              </div>
              <div data-wire="green" className="map-target n-ui-prop">
                <span className="n-ui-name text-fine">
                  <Icon name="users-three" />
                  {PROPS.author}
                </span>
                <span className="n-ui-val text-small">
                  <span className="n-person">
                    <span className="n-avatar">{POST.initials}</span>
                    {POST.author}
                  </span>
                </span>
              </div>
              <div data-wire="orange" className="map-target n-ui-prop">
                <span className="n-ui-name text-fine">
                  <Icon name="tag" />
                  {PROPS.category}
                </span>
                <span className="n-ui-val">
                  <span className="n-ui-tag text-fine" data-tone="red">
                    {POST.category}
                  </span>
                </span>
              </div>
              <div data-wire="red" className="map-target n-ui-prop">
                <span className="n-ui-name text-fine">
                  <Icon name="tag" />
                  {PROPS.tags}
                </span>
                <span className="n-ui-val">
                  <span className="n-ui-tag text-fine" data-tone="green">
                    {POST.tags}
                  </span>
                </span>
              </div>
            </div>
            <div className="n-discussions mt-4">
              <p className="n-view-details text-fine">{POST.discussions}</p>
              <p className="n-comment mt-1.5 text-small">
                <span className="n-comment-avatar" />
                <span className="n-comment-ph">{POST.comment}</span>
              </p>
            </div>
            <div className="n-body mt-4 text-small">
              <p className="n-reading">{POST.readingTime}</p>
              <p data-wire="pink" className="map-target">
                {POST.body}
              </p>
              <p className="n-body-h text-ui">{POST.heading}</p>
              <p>{POST.body2}</p>
            </div>
          </div>

          {/* the post page that Post becomes */}
          <SiteFrame host={host}>
            <div aria-hidden="true">
              <div className="n-c-gray flex h-[44px] w-[44px] items-center text-head-l leading-none">
                <Icon name="dog" />
              </div>
              <Target wire="purple" className="title-slab title-display mt-2 block text-head-m">
                {POST.title}
              </Target>
              <p className="mt-3 text-lead leading-relaxed text-ink">{POST.description}</p>
              <div className="mt-4 border-b border-line pb-3">
                <Target wire="teal" className="block">
                  <PropertyRow name={PROPS.published}>{POST.meta}</PropertyRow>
                </Target>
                <Target wire="green" className="block">
                  <PropertyRow name={PROPS.author}>{POST.author}</PropertyRow>
                </Target>
                <Target wire="orange" className="block">
                  <PropertyRow name={PROPS.category}>
                    <Tag color="orange">{POST.category}</Tag>
                  </PropertyRow>
                </Target>
                <Target wire="red" className="block">
                  <PropertyRow name={PROPS.tags}>
                    <Tag color="green">{POST.tags}</Tag>
                  </PropertyRow>
                </Target>
              </div>
              <p className="n-reading mt-4 text-body text-sub">{POST.readingTime}</p>
              <Target wire="pink" className="mt-2 block text-body leading-relaxed text-ink">
                {POST.body}
              </Target>
              <p className="title-slab mt-4 text-head-s">{POST.heading}</p>
              <p className="mt-2 text-body leading-relaxed text-ink">{POST.body2}</p>
            </div>
          </SiteFrame>
        </div>
        <Wires lines={POST_LINES} x1={POST_X1} />
      </div>
    </div>
  )
}

export function TemplateSideBySide({ T, content }: Props) {
  return (
    <MarketingSection id="side-by-side" labelledBy="side-by-side-title">
      <SectionHead
        id="side-by-side-title"
        align="center"
        eyebrow={<T k="features.mirror.eyebrow">see it work</T>}
        title={<T k="features.mirror.title">what you write, and the page it fills</T>}
        lede={
          <T k="features.mirror.lede">
            On the left, Notion. On the right, the very page it draws. Each row and property feeds the field of the same colour, and the page follows within a minute.
          </T>
        }
      />
      <div className="section-body space-y-16">
        <HomepageMap T={T} content={content} />
        <BlogMap T={T} content={content} />
      </div>
      <p className="mx-auto mt-10 max-w-measure text-center text-ui leading-relaxed text-sub">
        <T k="features.mirror.caption">Every word on the site is a row in one Notion database. Change a row, tick Published, and the page follows.</T>
      </p>
    </MarketingSection>
  )
}
