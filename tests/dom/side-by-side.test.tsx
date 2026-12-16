// The side-by-side section on /features (components/sections/template/side-by-side.tsx):
// a Notion row beside the thing it draws on the site. It is on /features, the
// one page that describes the template, so it always shows there; every word
// is a slot under features.mirror.*, and the first pair's right side reads the
// live home.hero.title row. On a connected database with no wording, the
// worded examples hide like any other slot.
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
  test("shows the three pairs and mirrors the live headline", () => {
    // the starter site (not from Notion) shows the built-in wording
    const el = draw({ "home.hero.title": "everything you need, nothing you don't" })
    const s = section(el)
    expect(s).not.toBeNull()
    expect(within(s!).getByRole("heading", { name: "the row, and the page it fills" })).toBeTruthy()
    // the pair headings
    for (const label of ["a headline", "a post", "a plan"]) {
      expect(within(s!).getByRole("heading", { name: label })).toBeTruthy()
    }
    // the first pair's right side is the real headline row, twice (row + render)
    const hero = within(s!).getAllByText("everything you need, nothing you don't")
    expect(hero.length).toBeGreaterThanOrEqual(2)
    // both columns are labelled
    expect(s!.textContent).toContain("In Notion")
    expect(s!.textContent).toContain("On your site")
  })

  test("on a connected database with no wording, the worded examples hide", () => {
    const el = draw(notionCopy({}))
    const s = section(el)
    expect(s).not.toBeNull()
    // the structure stays, but the example words are gone (slots hide)
    expect(s!.textContent).not.toContain("Introducing generic")
    expect(s!.textContent).not.toContain("Standard")
    expect(s!.textContent).not.toContain("a headline")
  })
})
