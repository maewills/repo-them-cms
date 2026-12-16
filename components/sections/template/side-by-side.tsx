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
const POST = KINDS[2] // "Post"

/** One Site Copy row, and the homepage field it feeds, share a wire's key and
 *  colour. The value is read from the real slot the key names (its fallback is
 *  the homepage's own wording, so an unconnected starter site shows the words,
 *  not the key). `site.name` is read with siteName, so its fallback is unused. */
const ROWS: { wire: Wire; key: string; keyKey: string; fallback: string }[] = [
  { wire: "orange", key: "site.name", keyKey: "features.mirror.map.name", fallback: "repo them" },
  { wire: "red", key: "home.hero.eyebrow", keyKey: "features.mirror.map.eyebrow", fallback: "generic, on purpose" },
  { wire: "purple", key: "home.hero.title", keyKey: "features.mirror.map.title", fallback: "everything you need, nothing you don't" },
  { wire: "green", key: "home.lead", keyKey: "features.mirror.map.lead", fallback: "Plain products with plain labels, and plain plans to go with them." },
  { wire: "teal", key: "home.cta.shop", keyKey: "features.mirror.map.shop", fallback: "Shop the shelf" },
  { wire: "pink", key: "home.cta.plans", keyKey: "features.mirror.map.plans", fallback: "See the plans" },
]

/** The Notion breadcrumb above a database or page. */
function Crumb({ parts }: { parts: React.ReactNode[] }) {
  return (
    <p className="db-crumb text-fine">
      <Icon name="grid-four" />
      {parts.map((part, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i ? <span aria-hidden="true">/</span> : null}
          {part}
        </span>
      ))}
    </p>
  )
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
const SITE_X1 = 44.6
const SITE_LINES: { wire: Wire; y1: number; x2: number; y2: number }[] = [
  { wire: "orange", y1: 27.8, x2: 71.8, y2: 27.7 },
  { wire: "red", y1: 40.0, x2: 71.0, y2: 36.0 },
  { wire: "purple", y1: 52.3, x2: 56.0, y2: 48.3 },
  { wire: "green", y1: 64.6, x2: 58.2, y2: 61.3 },
  { wire: "teal", y1: 76.9, x2: 65.1, y2: 71.8 },
  { wire: "pink", y1: 89.2, x2: 77.1, y2: 71.8 },
]

function HomepageMap({ T, content }: Props) {
  const value = (key: string, fallback: string) => slotText(content, key, fallback)
  return (
    <div>
      <p className="eyebrow mb-4 text-fine text-sub">
        <T k="features.mirror.site.label">site copy, every word a row</T>
      </p>
      <div className="relative">
        <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-24">
          {/* the Notion database */}
          <div data-notion aria-hidden="true" className="rounded-card border p-4 sm:p-5">
            <Crumb parts={[siteName(content), value("features.mirror.db.name", "Content")]} />
            <div className="db-head mt-3 flex items-center justify-between gap-3 pb-2.5">
              <span className="flex items-center gap-2">
                <Icon name="grid-four" />
                <span className="n-ui-title text-ui">{SITE_COPY}</span>
              </span>
              <span className="n-ui-name text-fine">{PROPS.published}</span>
            </div>
            <div className="db-rows mt-1">
              {ROWS.map((row) => (
                <div key={row.wire} data-wire={row.wire} className="db-row text-small">
                  <span className="db-wire" />
                  <span className="min-w-0">
                    <span className="db-key block truncate text-fine">{value(row.keyKey, row.key)}</span>
                    <span className="db-val block truncate">{row.key === "site.name" ? siteName(content) : value(row.key, row.fallback)}</span>
                  </span>
                  <span className="n-ui-tag text-fine" data-tone="gray">
                    {SITE_COPY}
                  </span>
                  <span className="n-ui-check" data-green data-on />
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
 *  becomes on the right. Each property is wired to its rendered spot; the
 *  Published tick (the gate) has no wire, which is the point of the caption. */
const POST_X1 = 45.9
const POST_LINES: { wire: Wire; y1: number; x2: number; y2: number }[] = [
  { wire: "purple", y1: 17.1, x2: 56.2, y2: 20.8 },
  { wire: "teal", y1: 29.2, x2: 56.2, y2: 28.9 },
  { wire: "green", y1: 34.7, x2: 56.2, y2: 35.9 },
  { wire: "orange", y1: 39.1, x2: 56.2, y2: 42.9 },
  { wire: "red", y1: 43.6, x2: 56.2, y2: 49.9 },
  { wire: "pink", y1: 51.7, x2: 56.2, y2: 64.3 },
]

function BlogMap({ T, content }: Props) {
  const value = (key: string, fallback: string) => slotText(content, key, fallback)
  const title = value("features.mirror.post.title", "Introducing generic")
  const body = value("features.mirror.post.body", "We make plain things and sell them plainly. The label says what is inside; the price says what it costs; the small print is large.")
  const heading = value("features.mirror.post.heading", "What is on the shelf")
  const bullet1 = value("features.mirror.post.bullet1", "Drink, corn flakes, shrimp, coffee, instant noodles and food. One of each, done properly.")
  const bullet2 = value("features.mirror.post.bullet2", "Each with its ingredients on the side and its price on the front.")
  const author = value("features.mirror.post.author", "Pat Generic")
  const initials = value("features.mirror.post.initials", "PG")
  const category = value("features.mirror.post.category", "News")
  const tags = value("features.mirror.post.tags", "News")

  return (
    <div>
      <p className="eyebrow mb-4 text-fine text-sub">
        <T k="features.mirror.post.label">a post, a page of its own</T>
      </p>
      <div className="relative">
        <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-24">
          {/* the Post, opened as a page in Notion */}
          <div data-notion aria-hidden="true" className="rounded-card border p-4 sm:p-5">
            <Crumb parts={[siteName(content), value("features.mirror.db.name", "Content"), value("features.mirror.post.crumb", "Posts")]} />
            <div className="n-ui-head mt-3">
              <span className="n-ui-icon">
                <Icon name="alien" />
              </span>
              <span data-wire="purple" className="map-target n-ui-title mt-2 block text-head-s">
                {title}
              </span>
            </div>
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
              <div data-wire="teal" className="map-target n-ui-prop">
                <span className="n-ui-name text-fine">
                  <Icon name="calendar-blank" />
                  {PROPS.publishedDate}
                </span>
                <span className="n-ui-val text-small">{value("features.mirror.post.date", "November 20, 2026")}</span>
              </div>
              <div data-wire="green" className="map-target n-ui-prop">
                <span className="n-ui-name text-fine">
                  <Icon name="users-three" />
                  {PROPS.author}
                </span>
                <span className="n-ui-val text-small">
                  <span className="n-person">
                    <span className="n-avatar">{initials}</span>
                    {author}
                  </span>
                </span>
              </div>
              <div data-wire="orange" className="map-target n-ui-prop">
                <span className="n-ui-name text-fine">
                  <Icon name="tag" />
                  {PROPS.category}
                </span>
                <span className="n-ui-val">
                  <span className="n-ui-tag text-fine" data-tone="orange">
                    {category}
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
                    {tags}
                  </span>
                </span>
              </div>
            </div>
            <div className="n-body mt-4 text-small">
              <p data-wire="pink" className="map-target">
                {body}
              </p>
              <p className="n-body-h text-ui">{heading}</p>
              <ul className="n-body-list text-small">
                <li>{bullet1}</li>
                <li>{bullet2}</li>
              </ul>
            </div>
          </div>

          {/* the post page that Post becomes */}
          <SiteFrame host={value("features.mirror.post.host", "your-site.example/blog/introducing-generic")}>
            <div aria-hidden="true">
              <div className="n-c-gray flex h-[44px] w-[44px] items-center text-head-l leading-none">
                <Icon name="alien" />
              </div>
              <Target wire="purple" className="title-slab title-display mt-2 block text-head-m">
                {title}
              </Target>
              <div className="mt-4 border-b border-line pb-3">
                <Target wire="teal" className="block">
                  <PropertyRow name={PROPS.published}>{value("features.mirror.post.meta", "20 November 2026 · 3 min read")}</PropertyRow>
                </Target>
                <Target wire="green" className="block">
                  <PropertyRow name={PROPS.author}>{author}</PropertyRow>
                </Target>
                <Target wire="orange" className="block">
                  <PropertyRow name={PROPS.category}>
                    <Tag color="orange">{category}</Tag>
                  </PropertyRow>
                </Target>
                <Target wire="red" className="block">
                  <PropertyRow name={PROPS.tags}>
                    <Tag color="green">{tags}</Tag>
                  </PropertyRow>
                </Target>
              </div>
              <Target wire="pink" className="mt-4 block text-body leading-relaxed text-ink">
                {body}
              </Target>
              <p className="title-slab mt-4 text-head-s">{heading}</p>
              <ul className="mt-2 space-y-1 text-body leading-relaxed text-ink">
                <li className="flex gap-2">
                  <span aria-hidden="true" className="text-sub">
                    •
                  </span>
                  {bullet1}
                </li>
                <li className="flex gap-2">
                  <span aria-hidden="true" className="text-sub">
                    •
                  </span>
                  {bullet2}
                </li>
              </ul>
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
