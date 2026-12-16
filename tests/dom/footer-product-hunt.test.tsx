// The Product Hunt launch card in the footer (components/layout/site-footer.tsx):
// always in the footer (a link alone, PRODUCT_HUNT_URL or the cta row's own,
// turns it on; a fork clears the address to take it away). It is laid out like
// Product Hunt's embed card — the thumbnail, the product title, a line and the
// coral Product Hunt pill — but its thumbnail is the site's own mark, never
// Product Hunt's hotlinked image.
import { render, within } from "@testing-library/react"
import { describe, expect, test, vi } from "vitest"

import { SiteFooter } from "@/components/layout/site-footer"
import { PRODUCT_HUNT_URL } from "@/lib/site"
import { notionCopy } from "@/lib/slots"

vi.mock("next/navigation", () => ({ usePathname: () => "/", useRouter: () => ({ push: () => {} }) }))
// next/font runs only in Next's compiler; the layout needs its class names alone
vi.mock("@/app/fonts", () => ({ FONT_VARIABLES: "" }))

const footer = (content: Record<string, string>) =>
  render(<SiteFooter content={content} cookies={false} />).container as HTMLElement

// the card's own button: an anchor to Product Hunt inside the labelled section
const card = (el: HTMLElement) => el.querySelector("section[aria-labelledby='footer-ph-title']") as HTMLElement | null

describe("the footer's Product Hunt card", () => {
  test("is always in the footer, with the built-in wording, the site's mark, and the coral pill out to the launch", () => {
    // even the starter site (no Notion): the built-in wording shows
    const el = footer({})
    const section = card(el)
    expect(section).not.toBeNull()
    // the built-in heading
    expect(within(section!).getByRole("heading", { name: "REPO THEM - Notion CMS" })).toBeTruthy()
    // the thumbnail is the site's own drawing, not a hotlinked Product Hunt image
    expect(section!.querySelector("svg.mark")).not.toBeNull()
    expect(section!.querySelector("img")).toBeNull()
    // the pill links out to the launch, in a new tab, telling it nothing
    const button = within(section!).getByRole("link", { name: /Check it out on Product Hunt/ }) as HTMLAnchorElement
    expect(button.getAttribute("href")).toBe(PRODUCT_HUNT_URL)
    expect(button.getAttribute("target")).toBe("_blank")
    expect(button.getAttribute("rel")).toBe("noopener noreferrer")
    // it wears Product Hunt's coral, held the same in every look
    expect(button.className).toContain("bg-[#ff6154]")
  })

  test("takes the Notion row's wording and link when they are set", () => {
    const el = footer(
      notionCopy({
        "footer.ph.title": "On Product Hunt",
        "footer.ph.body": "A Notion-powered CMS and Next.js starter template",
        "footer.ph.cta": "See it on Product Hunt",
      }),
    )
    const section = card(el)
    expect(section).not.toBeNull()
    expect(within(section!).getByRole("heading", { name: "On Product Hunt" })).toBeTruthy()
    expect(within(section!).getByRole("link", { name: /See it on Product Hunt/ })).toBeTruthy()
  })

  test("stays off when a fork clears PRODUCT_HUNT_URL and the row has no link of its own", async () => {
    vi.resetModules()
    vi.doMock("@/lib/site", async (original) => ({
      ...(await original<typeof import("@/lib/site")>()),
      PRODUCT_HUNT_URL: "",
    }))
    const { SiteFooter: ForkFooter } = await import("@/components/layout/site-footer")
    const { notionCopy: mark } = await import("@/lib/slots")
    const el = render(
      <ForkFooter content={mark({ "footer.ph.title": "On Product Hunt", "footer.ph.cta": "Check it out" })} cookies={false} />,
    ).container as HTMLElement
    vi.doUnmock("@/lib/site")
    expect(el.querySelector("section[aria-labelledby='footer-ph-title']")).toBeNull()
  })
})
