import CourseScraper from '../../scripts/scrape-courses.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { university, courseCatalogUrl } = req.body;

    if (!university) {
      return res.status(400).json({ error: 'University name is required' });
    }

    const scraper = new CourseScraper();
    await scraper.init();

    let courses = [];

    // Use university-specific scrapers or generic scraper
    if (university.toLowerCase().includes('harvard')) {
      courses = await scraper.scrapeHarvardCourses();
    } else if (university.toLowerCase().includes('stanford')) {
      courses = await scraper.scrapeStanfordCourses();
    } else if (university.toLowerCase().includes('mit')) {
      courses = await scraper.scrapeMITCourses();
    } else if (courseCatalogUrl) {
      courses = await scraper.scrapeGenericUniversity({ name: university }, courseCatalogUrl);
    } else {
      await scraper.close();
      return res.status(400).json({ 
        error: 'Course catalog URL is required for custom universities' 
      });
    }

    await scraper.close();

    // Return the scraped courses
    res.status(200).json({
      success: true,
      university,
      courseCount: courses.length,
      courses
    });

  } catch (error) {
    console.error('Course scraping error:', error);
    res.status(500).json({ 
      error: 'Failed to scrape courses',
      details: error.message 
    });
  }
} 