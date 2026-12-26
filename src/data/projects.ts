/**
 * Google Search Console snapshots shown in the "Search Performance Results" section.
 * All client names are kept private. Metrics strictly match the attached screenshots.
 */

export interface SearchStat {
  label: string;
  value: string;
}

export interface SearchResultCard {
  id: string;
  title: string;
  period: string;
  summary: string;
  stats: SearchStat[];
  screenshot: ResultScreenshot;
  whatsappMessage: string;
}

export interface ResultScreenshot {
  src: string;
  alt: string;
  label: string;
  caption: string;
}

export const SEARCH_RESULTS: SearchResultCard[] = [
  {
    id: 'high-visibility-growth',
    title: 'High-Visibility Search Growth',
    period: '13 Jul – 9 Oct 2025',
    summary: '42.7K visits from Google Search in about 3 months.',
    stats: [
      { label: 'Clicks', value: '42.7K' },
      { label: 'Impressions', value: '667K' },
      { label: 'CTR', value: '6.4%' },
      { label: 'Avg. Position', value: '6.2' },
    ],
    screenshot: {
      src: '/assets/aistudio/20_80178847.jpg',
      alt: 'Google Search Console snapshot from 13 Jul to 9 Oct 2025 showing 42.7K clicks, 667K impressions, 6.4% CTR and 6.2 average position',
      label: '13 Jul – 9 Oct 2025 · 3 months',
      caption: '42.7K clicks · 667K impressions · 6.4% CTR · Avg position 6.2',
    },
    whatsappMessage:
      'Hi Minsha, I saw the High-Visibility Search Growth result and want a free website audit.',
  },
  {
    id: 'strong-search-visibility',
    title: 'Strong Search Visibility',
    period: '19 Jul – 16 Oct 2025',
    summary: '456K search impressions with an average position of 4.6.',
    stats: [
      { label: 'Clicks', value: '3.31K' },
      { label: 'Impressions', value: '456K' },
      { label: 'CTR', value: '0.7%' },
      { label: 'Avg. Position', value: '4.6' },
    ],
    screenshot: {
      src: '/assets/aistudio/15_07731d7d.jpg',
      alt: 'Google Search Console snapshot from 19 Jul to 16 Oct 2025 showing 3.31K clicks, 456K impressions, 0.7% CTR and 4.6 average position',
      label: '19 Jul – 16 Oct 2025 · 3 months',
      caption: '3.31K clicks · 456K impressions · 0.7% CTR · Avg position 4.6',
    },
    whatsappMessage:
      'Hi Minsha, I saw the Strong Search Visibility result and want a free website audit.',
  },
  {
    id: 'high-ctr-performance',
    title: 'High Click-Through Performance',
    period: '18 Jul – 17 Oct 2025',
    summary: 'Nearly 12 in every 100 search views became a click.',
    stats: [
      { label: 'Clicks', value: '39.1K' },
      { label: 'Impressions', value: '328K' },
      { label: 'CTR', value: '11.9%' },
      { label: 'Avg. Position', value: '6.3' },
    ],
    screenshot: {
      src: '/assets/aistudio/16_537c696e.jpg',
      alt: 'Google Search Console snapshot from 18 Jul to 17 Oct 2025 showing 39.1K clicks, 328K impressions, 11.9% CTR and 6.3 average position',
      label: '18 Jul – 17 Oct 2025 · 3 months',
      caption: '39.1K clicks · 328K impressions · 11.9% CTR · Avg position 6.3',
    },
    whatsappMessage:
      'Hi Minsha, I saw the High Click-Through Performance result and want a free website audit.',
  },
];

export const MORE_RESULTS_SNAPSHOTS: ResultScreenshot[] = [
  {
    src: '/assets/aistudio/100_69f783e9.jpg',
    alt: 'Google Search Console 3-month performance snapshot from 17 Jul to 27 Sep 2025 showing 315K clicks, 4.62M impressions, 6.8% CTR and 5.7 average position',
    label: '17 Jul – 27 Sep 2025 · 3 months',
    caption: '315K clicks · 4.62M impressions · 6.8% CTR · Avg position 5.7',
  },
  {
    src: '/assets/aistudio/19_acb63e0e.jpg',
    alt: 'Google Search Console 28-day performance snapshot from 15 Sep to 9 Oct 2025 showing 19.4K clicks, 257K impressions, 7.5% CTR and 5.2 average position',
    label: '15 Sep – 9 Oct 2025 · 28 days',
    caption: '19.4K clicks · 257K impressions · 7.5% CTR · Avg position 5.2',
  },
  {
    src: '/assets/aistudio/13_4f839ac4.jpg',
    alt: 'Google Search Console 28-day performance snapshot from 21 Sep to 18 Oct 2025 showing 4.94K clicks, 234K impressions, 2.1% CTR and average position 8',
    label: '21 Sep – 18 Oct 2025 · 28 days',
    caption: '4.94K clicks · 234K impressions · 2.1% CTR · Avg position 8',
  },
  {
    src: '/assets/aistudio/18_481950bf.jpg',
    alt: 'Google Search Console 7-day performance snapshot from 6 Oct to 12 Oct 2025 showing 5.79K clicks, 73K impressions, 7.9% CTR and 5.6 average position',
    label: '6 Oct – 12 Oct 2025 · 7 days',
    caption: '5.79K clicks · 73K impressions · 7.9% CTR · Avg position 5.6',
  },
  {
    src: '/assets/aistudio/14_89f9f5ca.jpg',
    alt: 'Google Search Console 7-day performance snapshot from 12 Oct to 18 Oct 2025 showing 2.89K clicks, 103K impressions, 2.8% CTR and 7.7 average position',
    label: '12 Oct – 18 Oct 2025 · 7 days',
    caption: '2.89K clicks · 103K impressions · 2.8% CTR · Avg position 7.7',
  },
  {
    src: '/assets/aistudio/99_7366eb24.jpg',
    alt: 'Google Search Console 24-hour performance snapshot from 2 Oct 2025 showing 7.31K clicks, 154K impressions, 4.7% CTR and 5.4 average position',
    label: '2 Oct 2025 · 24 hours',
    caption: '7.31K clicks · 154K impressions · 4.7% CTR · Avg position 5.4',
  },
  {
    src: '/assets/aistudio/17_e6ef0dff.jpg',
    alt: 'Google Search Console 24-hour performance snapshot from 18 Oct to 19 Oct 2025 showing 180 clicks, 12.8K impressions, 1.4% CTR and 7.7 average position',
    label: '18 – 19 Oct 2025 · 24 hours',
    caption: '180 clicks · 12.8K impressions · 1.4% CTR · Avg position 7.7',
  },
];
