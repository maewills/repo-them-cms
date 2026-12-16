// The side-by-side section on /features (components/sections/template/side-by-side.tsx):
// the thing in Notion beside the very page it draws on the site, with a
// coloured wire from each part to where it lands. Two examples: the Site Copy
// database (its grid shows the slot keys, and its right side reads the live
// home.hero.* rows), and a Post opened as a page that becomes its post page.
// It is on /features, the one page that describes the template, so it always
// shows. The grid's column keys and the blog post are FIXED depictions drawn
// from code (not slots), so they read the same on every deployment — a
// connected site would otherwise read a stale or blank Notion value. The
// section's own framing (the heading, the two example labels) stays slots.
import { render, within } from "@testing-library/react"
import { describe, expect, test, vi } from "vitest"

import { makeT } from "@/components/system/notion-text"
import { TemplateSideBySide } from "@/components/sections/template/side-by-side"
import { notionCopy } from "@/lib/slots"

vi.mock("next/navigation", () => ({ usePathname: () => "/features", useRouter: () => ({ push: () => {} }) }))
vi.mock("@/app/fonts", () => ({ FONT_VARIABLES: "" }))

const draw = (content: Record<string, string>) =>
  render(<TemplateSideBySide T={makeT(content)} content={content} />).container as HTMLElement

const section = (el: HTMLElement) => el.querySelector("section[aria-labelledby='side-by-side-title']") as HTMLElement | null

describe("the /features side-by-side section", () => {
  test("shows both examples and mirrors the live headline", () => {
    // the starter site (not from Notion) shows the built-in wording
    const el = draw({ "home.hero.title": "everything you need, nothing you don't" })
    const s = section(el)
    expect(s).not.toBeNull()
    expect(within(s!).getByRole("heading", { name: "what you write, and the page it fills" })).toBeTruthy()
    // the two example labels, one per half (slots, shown on the starter site)
    expect(s!.textContent).toContain("site copy, every word a row")
    expect(s!.textContent).toContain("a post, a page of its own")
    // the homepage half: the grid shows the slot's key, and the right side the
    // live headline it names — the row's value appears in the grid and again on
    // the rendered page
    expect(s!.textContent).toContain("home.hero.title")
    const hero = within(s!).getAllByText("everything you need, nothing you don't")
    expect(hero.length).toBeGreaterThanOrEqual(2)
    // the blog half's depiction: the fixed "Why Dogs Are Good" post, on both
    // the Notion side and the rendered side
    expect(within(s!).getAllByText("Why Dogs Are Good").length).toBeGreaterThanOrEqual(1)
    expect(s!.textContent).toContain("Jo Regular")
    expect(s!.textContent).toContain("Business")
    expect(s!.textContent).toContain("Introduction: The Paws-itive Truth")
  })

  test("on a connected database with no wording, the fixed depictions stay and the slots hide", () => {
    const el = draw(notionCopy({}))
    const s = section(el)
    expect(s).not.toBeNull()
    // the fixed depictions are code, not slots, so they still read correctly —
    // this is the fix for the live site going blank
    expect(s!.textContent).toContain("Why Dogs Are Good")
    expect(s!.textContent).toContain("home.hero.title")
    expect(s!.textContent).toContain("Jo Regular")
    // the section's slot-driven words hide (no row, connected site)
    expect(s!.textContent).not.toContain("everything you need, nothing you don't")
    expect(s!.textContent).not.toContain("site copy, every word a row")
    expect(s!.textContent).not.toContain("a post, a page of its own")
  })
})
