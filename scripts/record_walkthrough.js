const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

async function record() {
  const outputDir = path.join(__dirname, "..", "public", "showcase");
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  console.log("Launching Chrome...");
  const browser = await chromium.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--autoplay-policy=no-user-gesture-required"],
  });

  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    recordVideo: {
      dir: outputDir,
      size: { width: 1440, height: 900 },
    },
  });

  const page = await context.newPage();
  console.log("Navigating to portfolio...");
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(2000);

  console.log("Showcasing Hero Chapter 1...");
  await page.waitForTimeout(2500);

  // Smooth scroll through Hero Phone Chapters
  console.log("Scrolling through Phone Story chapters...");
  const heroSection = await page.$("#hero");
  if (heroSection) {
    const box = await heroSection.boundingBox();
    if (box) {
      // Step through phone story tabs smoothly
      const tabs = await page.$$("button:has-text('Introduction'), button:has-text('The Creator'), button:has-text('The Numbers'), button:has-text('The Professional')");
      if (tabs.length >= 4) {
        console.log("Clicking The Creator tab...");
        await tabs[1].click();
        await page.waitForTimeout(3000);

        console.log("Clicking The Numbers tab...");
        await tabs[2].click();
        await page.waitForTimeout(2500);

        console.log("Clicking The Professional tab...");
        await tabs[3].click();
        await page.waitForTimeout(3000);
      }
    }
  }

  // Click explore button to glide to About
  console.log("Gliding to About section...");
  const exploreBtn = await page.$("button:has-text('Explore Person Behind The Frame')");
  if (exploreBtn) {
    await exploreBtn.click();
  } else {
    await page.evaluate(() => {
      document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
    });
  }
  await page.waitForTimeout(3000);

  // Hover on About portrait to reveal color
  console.log("Hovering on About portrait...");
  const aboutImg = await page.$("#about img");
  if (aboutImg) {
    await aboutImg.hover();
    await page.waitForTimeout(2000);
  }

  // Scroll to Experience Section
  console.log("Scrolling to Experience...");
  await page.evaluate(() => {
    document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
  });
  await page.waitForTimeout(3500);

  // Hover over Instagram showcase reels
  const reelCards = await page.$$("#experience a[href*='instagram']");
  if (reelCards.length > 0) {
    await reelCards[0].hover();
    await page.waitForTimeout(1200);
  }

  // Scroll slightly to Brand Collaborations & Monkmenthrift
  console.log("Showcasing Brands & Monkmenthrift...");
  await page.evaluate(() => {
    window.scrollBy({ top: 900, behavior: "smooth" });
  });
  await page.waitForTimeout(4000);

  // Scroll down to Achievements
  console.log("Scrolling to Achievements count-up...");
  await page.evaluate(() => {
    document.getElementById("achievements")?.scrollIntoView({ behavior: "smooth" });
  });
  await page.waitForTimeout(3000);

  // Scroll to Work (Frames in Print & Light)
  console.log("Scrolling to Work gallery...");
  await page.evaluate(() => {
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
  });
  await page.waitForTimeout(2500);

  // Test filter tabs
  const filterBtns = await page.$$("#work button");
  for (const btn of filterBtns) {
    const text = await btn.innerText();
    if (text.includes("Fashion") || text.includes("Streetwear") || text.includes("Portraits")) {
      await btn.click();
      await page.waitForTimeout(1500);
      break;
    }
  }
  // Click 'All' back
  const allBtn = await page.$("#work button:has-text('All')");
  if (allBtn) {
    await allBtn.click();
    await page.waitForTimeout(1200);
  }

  // Open Lightbox on first frame
  console.log("Opening Lightbox...");
  const firstFrame = await page.$("#work [role='button']");
  if (firstFrame) {
    await firstFrame.click();
    await page.waitForTimeout(2500);

    // Navigate next in lightbox
    console.log("Navigating Lightbox next...");
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(2000);

    // Close lightbox
    console.log("Closing Lightbox...");
    await page.keyboard.press("Escape");
    await page.waitForTimeout(1500);
  }

  // Scroll to Skills
  console.log("Scrolling to Skills...");
  await page.evaluate(() => {
    document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
  });
  await page.waitForTimeout(2500);

  // Scroll to Contact & Collaboration Matrix
  console.log("Scrolling to Contact...");
  await page.evaluate(() => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  });
  await page.waitForTimeout(3500);

  // Smooth scroll back to top to finish loop
  console.log("Gliding back to top...");
  await page.evaluate(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  await page.waitForTimeout(2500);

  console.log("Finishing recording...");
  await page.close();
  await context.close();
  await browser.close();

  // Find the generated video file and rename it
  const files = fs.readdirSync(outputDir).filter((f) => f.endsWith(".webm"));
  if (files.length > 0) {
    const latest = files.sort((a, b) => {
      return (
        fs.statSync(path.join(outputDir, b)).mtimeMs -
        fs.statSync(path.join(outputDir, a)).mtimeMs
      );
    })[0];

    const finalPath = path.join(outputDir, "aditya-jha-portfolio-walkthrough.webm");
    fs.copyFileSync(path.join(outputDir, latest), finalPath);
    console.log("SUCCESS: Video saved to", finalPath);
  }
}

record().catch((err) => {
  console.error("Recording error:", err);
  process.exit(1);
});
