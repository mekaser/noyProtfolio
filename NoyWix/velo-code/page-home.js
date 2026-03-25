// Velo Page Code - Home Page
// This code connects CMS collections to page elements using Wix Velo
// Demonstrates: $w selectors, dataset binding, dynamic rendering, event handling

import wixData from 'wix-data';
import wixWindow from 'wix-window';
import wixLocation from 'wix-location';

$w.onReady(async function () {
    // --- Load Skills from CMS and render dynamically ---
    await loadSkills();
    await loadProjects();
    await loadExperience();

    // --- Smooth scroll navigation ---
    $w('#btnViewWork').onClick(() => {
        wixWindow.scrollTo(0, $w('#projectsSection').y);
    });

    // --- Contact form submission handler ---
    $w('#contactForm').onSubmit((event) => {
        $w('#submitMessage').text = 'Thanks for reaching out! I will get back to you soon.';
        $w('#submitMessage').show('fade');
    });

    // --- Dynamic greeting based on time of day ---
    const hour = new Date().getHours();
    let greeting = 'Hello';
    if (hour < 12) greeting = 'Good morning';
    else if (hour < 18) greeting = 'Good afternoon';
    else greeting = 'Good evening';
    $w('#heroGreeting').text = `${greeting}, I'm`;
});

// Query Skills collection and populate repeater
async function loadSkills() {
    const results = await wixData.query('Skills')
        .ascending('order')
        .find();

    $w('#skillsRepeater').data = results.items.map(item => ({
        _id: item._id,
        category: item.category,
        tags: item.tags,
        icon: item.icon
    }));

    $w('#skillsRepeater').onItemReady(($item, itemData) => {
        $item('#skillCategory').text = itemData.category;
        $item('#skillTags').text = itemData.tags.join(' | ');
    });
}

// Query Projects collection and populate repeater
async function loadProjects() {
    const results = await wixData.query('Projects')
        .ascending('order')
        .find();

    $w('#projectsRepeater').data = results.items.map(item => ({
        _id: item._id,
        title: item.title,
        subtitle: item.subtitle,
        description: item.description,
        techStack: item.techStack,
        highlights: item.highlights,
        githubUrl: item.githubUrl,
        liveUrl: item.liveUrl,
        featured: item.featured
    }));

    $w('#projectsRepeater').onItemReady(($item, itemData) => {
        $item('#projectTitle').text = itemData.title;
        $item('#projectSubtitle').text = itemData.subtitle;
        $item('#projectDescription').html = itemData.description;
        $item('#techStackText').text = itemData.techStack.join(' | ');

        // Show/hide featured badge
        if (itemData.featured) {
            $item('#featuredBadge').show();
        } else {
            $item('#featuredBadge').hide();
        }

        // GitHub button
        $item('#btnGithub').onClick(() => {
            wixLocation.to(itemData.githubUrl);
        });

        // Live demo button (only show if URL exists)
        if (itemData.liveUrl) {
            $item('#btnLiveDemo').show();
            $item('#btnLiveDemo').onClick(() => {
                wixLocation.to(itemData.liveUrl);
            });
        } else {
            $item('#btnLiveDemo').hide();
        }
    });
}

// Query Experience collection and populate repeater
async function loadExperience() {
    const results = await wixData.query('Experience')
        .ascending('order')
        .find();

    $w('#experienceRepeater').data = results.items.map(item => ({
        _id: item._id,
        title: item.title,
        organization: item.organization,
        dateRange: item.dateRange,
        description: item.description,
        isCurrent: item.isCurrent
    }));

    $w('#experienceRepeater').onItemReady(($item, itemData) => {
        $item('#expTitle').text = itemData.title;
        $item('#expOrg').text = itemData.organization;
        $item('#expDate').text = itemData.dateRange;
        $item('#expDescription').html = itemData.description;

        // Highlight current positions
        if (itemData.isCurrent) {
            $item('#currentBadge').show();
        } else {
            $item('#currentBadge').hide();
        }
    });
}
