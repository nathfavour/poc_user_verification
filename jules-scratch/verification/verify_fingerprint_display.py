import re
from playwright.sync_api import sync_playwright, Page, expect

def run(playwright):
    browser = playwright.chromium.launch()
    page = browser.new_page()
    page.goto("http://localhost:3000")

    # Wait for the heading to be visible
    heading = page.get_by_role("heading", name="Resilient User ID Fingerprint")
    expect(heading).to_be_visible()

    # Wait for the fingerprint to be generated. It's a SHA-256 hash, so it should be 64 hex characters.
    fingerprint_element = page.locator('p.font-mono')
    # Use a regex to wait for the fingerprint to appear.
    expect(fingerprint_element).to_have_text(re.compile(r'^[0-9a-f]{64}$'), timeout=10000)

    # Take a screenshot
    page.screenshot(path="jules-scratch/verification/verification.png")

    browser.close()

with sync_playwright() as playwright:
    run(playwright)
