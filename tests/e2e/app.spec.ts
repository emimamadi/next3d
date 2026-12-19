import { expect, test } from "@playwright/test";

async function signIn(page: import("@playwright/test").Page) {
  await page.goto("/dashboard/login");
  await page.getByLabel("Username").fill("emad");
  await page.getByLabel("Password").fill("emad");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByRole("heading", { name: "Homepage dashboard" })).toBeVisible();
}

test("homepage renders and carousel advances", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: /ideas in another dimension/i })).toBeVisible();
  const pear = page.getByTestId("rotating-pear");
  await expect(pear).toBeVisible();
  expect(await pear.evaluate((element) => element.tagName.toLowerCase())).toBe("svg");
  const firstTransform = await pear.evaluate((element) => getComputedStyle(element).transform);
  await page.waitForTimeout(300);
  const secondTransform = await pear.evaluate((element) => getComputedStyle(element).transform);
  expect(secondTransform).not.toBe(firstTransform);
  await expect(page.getByLabel("Project 1 of 5")).toBeVisible();
  await page.getByRole("button", { name: "Next project" }).click();
  await expect(page.getByLabel("Project 2 of 5")).toBeVisible();

  await page.getByRole("link", { name: "Blog", exact: true }).click();
  await expect(page).toHaveURL(/\/blog$/);
  await expect(page.getByRole("heading", { name: /a fresh take on what's next/i })).toBeVisible();
});

test("mobile navigation opens and routes to sign in", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
  await page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: "Login" }).click();

  await expect(page).toHaveURL(/\/dashboard\/login$/);
  await expect(page.getByRole("heading", { name: "Welcome back" })).toBeVisible();
});

test("dashboard redirects unauthenticated visitors to login", async ({ page }) => {
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/dashboard\/login\?next=%2Fdashboard$/);
  await expect(page.getByRole("heading", { name: "Welcome back" })).toBeVisible();
});

test("dashboard edits and persists content and supports project CRUD", async ({ page }) => {
  await signIn(page);
  await expect(page.getByRole("heading", { name: "Homepage dashboard" })).toBeVisible();

  const brandName = page.getByRole("textbox", { name: "Brand name" });
  await brandName.fill("FORME TEST");
  await page.reload();
  await expect(page.getByRole("textbox", { name: "Brand name" })).toHaveValue("FORME TEST");

  await page.getByRole("button", { name: "+ Add project" }).click();
  await page.getByRole("textbox", { name: "Project name" }).fill("Test project");
  await page.getByRole("textbox", { name: "Category / year" }).fill("Testing · 2026");
  await page.getByLabel("Artwork style").selectOption("daydream");
  await page.getByRole("button", { name: "Save project" }).click();

  const project = page.getByRole("listitem").filter({ hasText: "Test project" });
  await expect(project).toContainText("Testing · 2026");
  await expect(project).toContainText("Daydream");

  await project.getByRole("button", { name: "Edit" }).click();
  await page.getByRole("textbox", { name: "Project name" }).fill("Updated project");
  await page.getByRole("button", { name: "Save project" }).click();
  await expect(page.getByRole("listitem").filter({ hasText: "Updated project" })).toBeVisible();

  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("listitem").filter({ hasText: "Updated project" }).getByRole("button", { name: "Delete" }).click();
  await expect(page.getByRole("listitem").filter({ hasText: "Updated project" })).toHaveCount(0);
});

test("dashboard reports invalid saved content without replacing it", async ({ page }) => {
  await signIn(page);
  await page.evaluate(() => localStorage.setItem("forme-homepage-content", "{}"));
  await page.reload();

  await expect(page.locator('p[role="alert"]')).toContainText("Saved homepage content is invalid");
  await expect(page.getByRole("textbox", { name: "Brand name" })).toHaveValue("FORME");
});

test("dashboard creates, edits, and deletes newsroom stories", async ({ page }) => {
  await signIn(page);
  await expect(page.getByRole("heading", { name: "Newsroom" })).toBeVisible();

  await page.getByRole("button", { name: "+ Add story" }).click();
  await page.getByRole("textbox", { name: "Title", exact: true }).fill("Dashboard story");
  await page.getByRole("textbox", { name: "URL slug" }).fill("dashboard-story");
  await page.getByRole("textbox", { name: "Category" }).fill("Testing");
  await page.getByRole("textbox", { name: "Author" }).fill("Test Author");
  await page.getByRole("textbox", { name: "Hero image URL" }).fill("https://example.com/image.jpg");
  await page.getByRole("textbox", { name: "Hero image description" }).fill("A test image");
  await page.getByRole("textbox", { name: "Deck / summary" }).fill("A story created from the dashboard.");
  await page.getByRole("textbox", { name: "Section heading" }).fill("The details");
  await page.getByRole("textbox", { name: "Paragraphs (one paragraph per line)" }).fill("The full story text.");
  await page.getByRole("button", { name: "Save story" }).click();

  const story = page.getByRole("listitem").filter({ hasText: "Dashboard story" });
  await expect(story).toBeVisible();
  await page.reload();
  await expect(page.getByRole("listitem").filter({ hasText: "Dashboard story" })).toBeVisible();

  await page.goto("/news");
  await page.getByRole("link", { name: /Dashboard story/ }).click();
  await expect(page).toHaveURL(/\/news\/dashboard-story$/);
  await expect(page.getByRole("heading", { name: "The details" })).toBeVisible();

  await page.goto("/dashboard");
  await page.getByRole("listitem").filter({ hasText: "Dashboard story" }).getByRole("button", { name: "Edit" }).click();
  await page.getByRole("textbox", { name: "Title", exact: true }).fill("Updated dashboard story");
  await page.getByRole("button", { name: "Save story" }).click();
  await expect(page.getByRole("listitem").filter({ hasText: "Updated dashboard story" })).toBeVisible();

  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("listitem").filter({ hasText: "Updated dashboard story" }).getByRole("button", { name: "Delete" }).click();
  await expect(page.getByRole("listitem").filter({ hasText: "Updated dashboard story" })).toHaveCount(0);
});

test("login creates a session and logout clears it", async ({ page }) => {
  await page.goto("/dashboard/login");
  await page.getByRole("textbox", { name: "Username" }).fill("emad");
  await page.getByLabel("Password").fill("incorrect-password");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.locator('p[role="alert"]')).toContainText("Invalid username or password");
  await expect(page).toHaveURL(/\/dashboard\/login$/);

  await page.getByLabel("Password").fill("emad");
  await page.getByRole("button", { name: "Sign in" }).click();

  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByRole("heading", { name: "Homepage dashboard" })).toBeVisible();
  const sessionCookie = (await page.context().cookies()).find((cookie) => cookie.name === "forme-auth-session");
  expect(sessionCookie?.httpOnly).toBe(true);

  await page.goto("/dashboard/logout");
  await page.getByRole("button", { name: "Log out" }).click();
  await expect(page).toHaveURL(/\/dashboard\/login$/);
  await expect(page.getByRole("heading", { name: "Welcome back" })).toBeVisible();
  await expect.poll(async () =>
    (await page.context().cookies()).some((cookie) => cookie.name === "forme-auth-session"),
  ).toBe(false);
});

test("blog filters and searches stories, previews one, and accepts newsletter signup", async ({ page }) => {
  await page.goto("/blog");

  const storyCards = page.locator(".blog-story-card");
  await expect(storyCards).toHaveCount(6);

  const filters = page.locator('[aria-label="Filter stories"]');
  await filters.getByRole("button", { name: "Culture" }).click();
  await expect(storyCards).toHaveCount(2);
  await expect(filters.getByRole("button", { name: "Culture" })).toHaveAttribute("aria-pressed", "true");

  await page.getByRole("textbox", { name: "Search stories" }).fill("no matching story");
  await expect(page.getByText(/no stories found/i)).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(storyCards).toHaveCount(6);

  await storyCards.first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);

  await page.getByRole("textbox", { name: "Your email address" }).fill("reader@example.com");
  await page.getByRole("button", { name: "Subscribe to the newsletter" }).click();
  await expect(page.getByText(/newsletter delivery isn't connected yet/i)).toBeVisible();
});
