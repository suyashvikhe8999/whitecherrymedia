/**
 * White Cherry Media — Easy Site Configuration
 * --------------------------------------------
 * Update your social links, Gmail address, services, or niches here
 * and the entire website updates automatically. No HTML edits required!
 */

window.WC_CONFIG = {
  brand: {
    name: "White Cherry Media",
    tagline: "Influencer Marketing · UGC · PR · Clipping Campaigns · Video Editing",
    year: 2026
  },

  // Social & contact links
  socials: {
    instagram: {
      label: "Instagram",
      handle: "@whitecherrymedia",
      url: "https://www.instagram.com/whitecherrymedia?avpt=MXd5eDJhczF2Zmc5NA%3D%3D&utm_source=qr"
    },
    linkedin: {
      label: "LinkedIn",
      handle: "in/whitecherrymedia3",
      url: "https://www.linkedin.com/in/whitecherrymedia3"
    },
    gmail: {
      label: "Gmail",
      address: "whitecherrymedia3@gmail.com"
    }
  },

  // Core snapshot numbers shown in the hero card
  snapshotStats: [
    { value: "5", label: "Core Services" },
    { value: "10", label: "Niches Covered" },
    { value: "7", label: "Step Execution" }
  ],

  // Five core agency services
  services: [
    {
      id: "influencer-marketing",
      title: "Influencer Marketing",
      description:
        "Strategic brand-creator partnerships across reels, shorts, and long-form videos engineered for authentic reach and real conversions.",
      tags: ["Brand Deals", "Product Launches", "Multi-Creator"],
      icon: "users"
    },
    {
      id: "ugc-campaigns",
      title: "UGC Campaigns",
      description:
        "Scroll-stopping user-generated content tailored for paid ads, product pages, and organic social feeds — built to convert.",
      tags: ["Ad Creatives", "Hook Testing", "Usage Rights"],
      icon: "smartphone"
    },
    {
      id: "pr-services",
      title: "PR Services",
      description:
        "Curated PR gifting, buzz seeding, creator shoutouts, and positioning campaigns that keep your brand part of the daily feed.",
      tags: ["PR Seeding", "Unboxings", "Brand Buzz"],
      icon: "megaphone"
    },
    {
      id: "clipping-campaigns",
      title: "Clipping Page Campaigns",
      description:
        "High-velocity brand campaigns distributed across dedicated clipping pages to maximize short-form impressions and viral momentum.",
      tags: ["Viral Clips", "Podcast & Launch", "Volume Reach"],
      icon: "scissors"
    },
    {
      id: "video-editing",
      title: "Video Editors On-Demand",
      description:
        "Vetted short-form and long-form video editors available for both brands and busy creators — crisp pacing, retention-first cuts.",
      tags: ["For Brands", "For Creators", "Fast Turnaround"],
      icon: "video"
    }
  ],

  // 7-step end-to-end campaign execution workflow
  executionSteps: [
    {
      num: "01",
      title: "Shortlisting",
      subtitle: "Finding the exact right voices",
      description:
        "We curate a data-backed shortlist matched to your brand tone, target audience, niche, and budget — filtering out vanity-only accounts.",
      deliverable: "Brand-Ready Creator Shortlist",
      points: ["Audience & engagement checks", "Niche & tone alignment", "Budget-tiered recommendations"]
    },
    {
      num: "02",
      title: "Onboarding",
      subtitle: "Zero confusion from day one",
      description:
        "We lock in deliverables, usage rights, posting timelines, and brand guidelines so every creator enters the campaign fully aligned.",
      deliverable: "Confirmed Lineup & Live Tracker",
      points: ["Deliverable & timeline lock", "Contract & guidelines handoff", "Centralized campaign sheet"]
    },
    {
      num: "03",
      title: "Sharing Scripts",
      subtitle: "Creative briefs that feel native",
      description:
        "We craft and share punchy hooks, talking points, do's & don'ts, and brand briefs that preserve each creator's natural style.",
      deliverable: "Approved Scripts & Creative Briefs",
      points: ["Scroll-stopping hook angles", "Clear CTA & product notes", "Creator-native framing"]
    },
    {
      num: "04",
      title: "Video Approval",
      subtitle: "Quality control before going live",
      description:
        "Every draft is reviewed for brand accuracy, pacing, audio/visual polish, captions, and CTA placement — coordinating revisions smoothly.",
      deliverable: "Sign-Off Ready Final Cuts",
      points: ["Brand compliance review", "Revision coordination", "Caption & hook polish"]
    },
    {
      num: "05",
      title: "Managing Creators",
      subtitle: "Smooth posting & coordination",
      description:
        "Day-to-day follow-ups, posting reminders, promo code/link checks, and live coordination so your team never chases DMs.",
      deliverable: "On-Time Live Content Rollout",
      points: ["Live scheduling reminders", "Tracking link verification", "Single point of contact"]
    },
    {
      num: "06",
      title: "Payment Negotiation",
      subtitle: "Fair rates & clean settlements",
      description:
        "We negotiate competitive creator fees on your behalf, coordinate deliverables-based milestones, and handle creator payouts cleanly.",
      deliverable: "Optimized Budget & Cleared Payouts",
      points: ["Market-rate fee negotiation", "Milestone & invoice tracking", "Transparent cost breakdown"]
    },
    {
      num: "07",
      title: "Final Report",
      subtitle: "Numbers you can act on",
      description:
        "A clear wrap-up report capturing views, engagement, top-performing hooks/creators, CPM insights, and next-campaign recommendations.",
      deliverable: "Executive Campaign Wrap Report",
      points: ["Views, likes, shares & saves", "Top creator & hook insights", "Next-step scaling roadmap"]
    }
  ],

  // 10 unique content niches we execute campaigns across (creator list stays private)
  niches: [
    "Fashion",
    "Beauty",
    "Lifestyle",
    "Tech",
    "Educational",
    "Infotainment",
    "Gaming",
    "Food",
    "Yapping",
    "Comedy"
  ]
};
