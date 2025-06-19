const puppeteer = require('puppeteer');
const cheerio = require('cheerio');
const axios = require('axios');

class CourseScraper {
  constructor() {
    this.browser = null;
    this.userAgent = process.env.SCRAPER_USER_AGENT || 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36';
    this.delayMs = parseInt(process.env.SCRAPER_DELAY) || 2000;
  }

  async init() {
    this.browser = await puppeteer.launch({
      headless: "new",
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-accelerated-2d-canvas',
        '--no-first-run',
        '--no-zygote',
        '--disable-gpu'
      ]
    });
  }

  async close() {
    if (this.browser) {
      await this.browser.close();
    }
  }

  async delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Generic course scraping method
  async scrapeCourses(university, config) {
    try {
      const page = await this.browser.newPage();
      await page.setUserAgent(this.userAgent);
      await page.setViewport({ width: 1920, height: 1080 });

      console.log(`Scraping courses for ${university.name}...`);
      
      const courses = [];
      
      for (const url of config.urls) {
        console.log(`Scraping from: ${url}`);
        
        await page.goto(url, { waitUntil: 'networkidle2' });
        await this.delay(this.delayMs);

        const content = await page.content();
        const $ = cheerio.load(content);
        
        const scrapedCourses = await this.parseCourses($, config.selectors);
        courses.push(...scrapedCourses);
        
        console.log(`Found ${scrapedCourses.length} courses from ${url}`);
      }

      await page.close();
      return courses;
      
    } catch (error) {
      console.error(`Error scraping courses for ${university.name}:`, error);
      return [];
    }
  }

  // Parse courses using provided selectors
  async parseCourses($, selectors) {
    const courses = [];
    
    $(selectors.courseContainer).each((index, element) => {
      try {
        const course = {
          code: $(element).find(selectors.code).text().trim(),
          name: $(element).find(selectors.name).text().trim(),
          description: $(element).find(selectors.description).text().trim(),
          credits: this.extractCredits($(element).find(selectors.credits).text()),
          prerequisites: $(element).find(selectors.prerequisites).text().trim(),
        };

        // Clean and validate course data
        if (course.code && course.name) {
          courses.push(course);
        }
      } catch (error) {
        console.error('Error parsing course:', error);
      }
    });

    return courses;
  }

  // Extract credits from text
  extractCredits(text) {
    const creditMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:credit|cr|hour|hr)/i);
    return creditMatch ? parseFloat(creditMatch[1]) : null;
  }

  // University-specific scrapers
  async scrapeHarvardCourses() {
    const config = {
      urls: [
        'https://courses.harvard.edu/search?q=*&school=fas',
        'https://courses.harvard.edu/search?q=*&school=seas'
      ],
      selectors: {
        courseContainer: '.course-item',
        code: '.course-code',
        name: '.course-title',
        description: '.course-description',
        credits: '.course-credits',
        prerequisites: '.course-prerequisites'
      }
    };

    return await this.scrapeCourses({ name: 'Harvard University' }, config);
  }

  async scrapeStanfordCourses() {
    const config = {
      urls: [
        'https://explorecourses.stanford.edu/search?view=catalog&filter-coursestatus-Active=on&page=0&catalog=&academicYear=&subject=CS&q='
      ],
      selectors: {
        courseContainer: '.courseInfo',
        code: '.courseNumber',
        name: '.courseTitle',
        description: '.courseDescription',
        credits: '.courseCredits',
        prerequisites: '.coursePrerequisites'
      }
    };

    return await this.scrapeCourses({ name: 'Stanford University' }, config);
  }

  async scrapeMITCourses() {
    const config = {
      urls: [
        'https://catalog.mit.edu/subjects/'
      ],
      selectors: {
        courseContainer: '.courseblock',
        code: '.courseblocktitle strong',
        name: '.courseblocktitle',
        description: '.courseblockdesc',
        credits: '.courseblocktitle',
        prerequisites: '.courseblockdesc'
      }
    };

    return await this.scrapeCourses({ name: 'MIT' }, config);
  }

  // Generic scraper for any university
  async scrapeGenericUniversity(university, courseCatalogUrl) {
    const config = {
      urls: [courseCatalogUrl],
      selectors: {
        courseContainer: '.course, .course-item, .courseblock, [class*="course"]',
        code: '[class*="code"], [class*="number"], strong',
        name: '[class*="title"], [class*="name"], h3, h4',
        description: '[class*="description"], [class*="desc"], p',
        credits: '[class*="credit"], [class*="unit"], [class*="hour"]',
        prerequisites: '[class*="prerequisite"], [class*="requirement"]'
      }
    };

    return await this.scrapeCourses(university, config);
  }
}

// CLI usage
async function main() {
  const scraper = new CourseScraper();
  
  try {
    await scraper.init();
    
    const university = process.argv[2];
    const url = process.argv[3];
    
    if (!university) {
      console.log('Usage: node scrape-courses.js <university_name> [course_catalog_url]');
      console.log('Examples:');
      console.log('  node scrape-courses.js "Harvard University"');
      console.log('  node scrape-courses.js "Custom University" "https://example.edu/courses"');
      return;
    }

    let courses = [];
    
    if (university.toLowerCase().includes('harvard')) {
      courses = await scraper.scrapeHarvardCourses();
    } else if (university.toLowerCase().includes('stanford')) {
      courses = await scraper.scrapeStanfordCourses();
    } else if (university.toLowerCase().includes('mit')) {
      courses = await scraper.scrapeMITCourses();
    } else if (url) {
      courses = await scraper.scrapeGenericUniversity({ name: university }, url);
    } else {
      console.log('Please provide a course catalog URL for custom universities');
      return;
    }

    console.log(`\nScraped ${courses.length} courses:`);
    console.log(JSON.stringify(courses, null, 2));
    
    // Save to file
    const fs = require('fs');
    const filename = `${university.toLowerCase().replace(/\s+/g, '_')}_courses.json`;
    fs.writeFileSync(filename, JSON.stringify(courses, null, 2));
    console.log(`\nCourses saved to ${filename}`);
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await scraper.close();
  }
}

// Export for use in other modules
module.exports = CourseScraper;

// Run if called directly
if (require.main === module) {
  main();
} 