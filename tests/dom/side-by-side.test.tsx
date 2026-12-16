// The side-by-side section on /features (components/sections/template/side-by-side.tsx):
// the thing in Notion beside the very page it draws on the site, with a
// coloured wire from each part to where it lands. Two examples: the Site Copy
// rows that fill the homepage (whose right side reads the live home.hero.title
// row), and a Post opened as a page that becomes its post page. It is on
// /features, the one page that describes the template, so it always shows;
// every editorial word is a slot under features.mirror.*, so on a connected
// database with no wording the worded examples hide like any other slot.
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
    // the two example labels, one per half
    expect(s!.textContent).toContain("site copy, every word a row")
    expect(s!.textContent).toContain("a post, a page of its own")
    // the homepage half's right side is the real headline row, twice (row + render)
    const hero = within(s!).getAllByText("everything you need, nothing you don't")
    expect(hero.length).toBeGreaterThanOrEqual(2)
    // the blog half's depiction: the real "Why Dogs Are Good" post
    expect(s!.textContent).toContain("Why Dogs Are Good")
    expect(s!.textContent).toContain("Jo Regular")
    expect(s!.textContent).toContain("Business")
    expect(s!.textContent).toContain("Introduction: The Paws-itive Truth")
  })

  test("on a connected database with no wording, the worded examples hide", () => {
    const el = draw(notionCopy({}))
    const s = section(el)
    expect(s).not.toBeNull()
    // the structure stays, but the example words are gone (slots hide)
    expect(s!.textContent).not.toContain("Why Dogs Are Good")
    expect(s!.textContent).not.toContain("everything you need, nothing you don't")
    expect(s!.textContent).not.toContain("site copy, every word a row")
  })
})
