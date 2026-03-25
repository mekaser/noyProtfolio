// Velo Dynamic Page Code - Individual Project Page
// This code runs on a dynamic page connected to the Projects CMS collection
// URL pattern: /projects/{slug}
// Demonstrates: dynamic pages, $w binding, SEO, wix-seo API

import wixSeo from 'wix-seo';
import wixWindow from 'wix-window';
import wixLocation from 'wix-location';

$w.onReady(function () {
    // The dataset is automatically connected to the dynamic page
    $w('#projectDataset').onReady(() => {
        const project = $w('#projectDataset').getCurrentItem();

        // Set page content from CMS data
        $w('#projectTitle').text = project.title;
        $w('#projectSubtitle').text = project.subtitle;
        $w('#projectDescription').html = project.description;

        // Render tech stack as tags
        if (project.techStack && project.techStack.length > 0) {
            $w('#techRepeater').data = project.techStack.map((tech, i) => ({
                _id: String(i),
                label: tech
            }));
            $w('#techRepeater').onItemReady(($item, data) => {
                $item('#techLabel').text = data.label;
            });
        }

        // Render highlights as bullet points
        if (project.highlights && project.highlights.length > 0) {
            $w('#highlightsRepeater').data = project.highlights.map((h, i) => ({
                _id: String(i),
                text: h
            }));
            $w('#highlightsRepeater').onItemReady(($item, data) => {
                $item('#highlightText').text = data.text;
            });
        }

        // Configure action buttons
        if (project.githubUrl) {
            $w('#btnGithub').link = project.githubUrl;
            $w('#btnGithub').target = '_blank';
        }

        if (project.liveUrl) {
            $w('#btnLiveDemo').link = project.liveUrl;
            $w('#btnLiveDemo').target = '_blank';
            $w('#btnLiveDemo').show();
        } else {
            $w('#btnLiveDemo').hide();
        }

        // Dynamic SEO using wix-seo API
        wixSeo.setTitle(`${project.title} | Noy Nayler Portfolio`);
        wixSeo.setMetaTags([
            { name: 'description', content: project.subtitle + ' - ' + project.techStack.join(', ') },
            { property: 'og:title', content: project.title },
            { property: 'og:description', content: project.subtitle }
        ]);
    });

    // Back to portfolio button
    $w('#btnBackToPortfolio').onClick(() => {
        wixLocation.to('/');
    });
});
