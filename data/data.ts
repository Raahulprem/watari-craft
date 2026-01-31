import { Item } from "@/types/chart";
import { ChartType, Layout } from "@/utils/enums";

export const suggestionPrompts: SuggestionsPrompts[] = [
  {
    category: "sales performance",
    suggestions: [
      "Which groups and categories are underperforming?",
      "What are the top-performing products this week?",
      "How is my store performing compared to regional competitors? ",
    ],
  },
  {
    category: "customer trends",
    suggestions: [
      "What is the average ticket size, and how can I improve it? ",
      "Why are ticket volumes dropping during weekdays?",
      "What products are driving higher footfall?",
    ],
  },
  {
    category: "Inventory & stock",
    suggestions: [
      "Which products should I reorder immediately?",
      "What overstocked items need promotion?",
      "What products will be in high demand next month?",
    ],
  },
  {
    category: "Promotions",
    suggestions: [
      "What are the top-performing promotional offers in my region?",
      "Which products should I promote to boost underperforming categories?",
      "What’s the best time to run my promotions?",
      "How should i structurise my pricing",
    ],
  },
  {
    category: "Workforce & staffing",
    suggestions: [
      "Are my staff schedules aligned with store needs?",
      "What is the average checkout time, and how can I reduce it?",
    ],
  },
];

// Define data for the line chart
export const lineChartData = {
  categories: ["Jan", "Feb", "Mar", "Apr", "May"],
  series: [
    { name: "Series 1", data: [1, 3, 2, 4, 5] },
    { name: "Series 2", data: [2, 4, 5, 1, 3] },
  ], // Data for the line series
};

// Define data for the bar chart
export const barChartData = {
  categories: [
    "Smartphones",
    "Laptops",
    "TVs",
    "Tablets",
    "Accessories",
    "Washing Machines",
    "Refrigerators",
    "Air Conditioners",
    "Dishwashers",
    "Beds",
    "Sofas",
    "Dining Sets",
  ],
  series: [
    {
      name: "Target Sales",
      data: [
        100000, 80000, 70000, 50000, 20000, 50000, 60000, 40000, 30000, 30000,
        50000, 40000,
      ],
    },
    {
      name: "Actual Sales",
      data: [
        90000, 50000, 80000, 30000, 25000, 35000, 50000, 45000, 20000, 25000,
        55000, 30000,
      ],
    },
    {
      name: "% of Target Achieved",
      data: [90, 62.5, 114.3, 60, 125, 70, 83.3, 112.5, 66.7, 83.3, 110, 75],
    },
  ],
};

// Define data for the pie chart
export const pieChartData = {
  categories: [
    "Gaming Laptops",
    "Smart TVs",
    "Smartphones",
    "Air Conditioners",
    "Refrigerators",
    "Soundbars",
    "Vacuum Cleaners",
    "Home Security Systems",
    "Kitchen Appliances",
    "Monitors",
  ], // Categories for the pie slices
  series: [500, 600, 800, 400, 300, 250, 200, 150, 350, 400], // Footfall data for the pie slices
};

// Define data for the area chart
export const areaChartData = {
  categories: [
    "Blenders",
    "Toasters",
    "Smartphone Cases",
    "Heaters",
    "Coffee Makers",
    "Microwave Ovens",
    "Juicers",
    "Electric Kettles",
    "Rice Cookers",
    "Water Purifiers",
  ], // Categories for the x-axis
  series: [
    {
      name: "Stock Level",
      data: [500, 400, 1000, 600, 300, 450, 250, 350, 200, 300],
    },
    { name: "Sales Velocity", data: [20, 15, 150, 10, 25, 12, 8, 18, 10, 15] },
  ], // Data for the area chart
};

export const item1: Item = {
  layout: Layout.Alpha,
  chartType: ChartType.Bar,
  chartData: { ...barChartData },
  keyItem: `<p><strong>Underperforming Items</strong> 🚨</p><p><strong>Electronics</strong> 💻:</p><ul><li>Laptops (62.5% of target) 📉</li><li>Tablets (60% of target) 📊</li></ul><p><strong>Appliances</strong> 🏠:</p><ul><li>Washing Machines (70% of target) 🧺</li><li>Dishwashers (66.7% of target) 🍽️</li></ul><p><strong>Furniture</strong> 🛋️:</p><ul><li>Dining Sets (75% of target) 🍽️</li></ul><p><br></p>`,
  insight: `<h2><strong>Major Insights:</strong></h2>
  <ul>
  <li style="font-weight: 400;"><strong>Electronics</strong><span style="font-weight: 400;">:</span></li>
  <ul>
  <li style="font-weight: 400;"><strong>Laptops (62.5%)</strong><span style="font-weight: 400;"> are underperforming compared to </span><strong>nearby stores (75%)</strong><span style="font-weight: 400;">, indicating lower demand or lack of visibility in promotions.</span></li>
  </ul>
  <li style="font-weight: 400;"><strong>Appliances</strong><span style="font-weight: 400;">:</span></li>
  <ul>
  <li style="font-weight: 400;"><strong>Washing Machines (70%)</strong><span style="font-weight: 400;"> are trailing behind the </span><strong>regional benchmark (85%)</strong><span style="font-weight: 400;">, suggesting price sensitivity or insufficient promotion of features.</span></li>
  </ul>
  <li style="font-weight: 400;"><strong>Furniture</strong><span style="font-weight: 400;">:</span></li>
  </ul>
  <p><strong>Dining Sets (75%)</strong><span style="font-weight: 400;"> are underperforming compared to their </span><strong>historical performance of 90%</strong><span style="font-weight: 400;">, likely due to declining seasonal demand or competing products.</span></p>`,
  actionable: `<ul>
  <li>
    <strong style="background-color: transparent; color: rgb(17, 24, 28)"
      >Electronics</strong
    ><span style="background-color: transparent; color: rgb(17, 24, 28)"
      >:</span
    >
  </li>
  <li class="ql-indent-1">
    <strong style="background-color: transparent; color: rgb(17, 24, 28)"
      >Run targeted back-to-school promotions</strong
    ><span style="background-color: transparent; color: rgb(17, 24, 28)">
      for Laptops with a focus on affordability and education needs.&nbsp;</span
    >
  </li>
  <br />
  <li>
    <strong style="background-color: transparent; color: rgb(17, 24, 28)"
      >Appliances</strong
    ><span style="background-color: transparent; color: rgb(17, 24, 28)"
      >:</span
    >
  </li>
  <li class="ql-indent-1">
    <strong style="background-color: transparent; color: rgb(17, 24, 28)"
      >Introduce energy efficiency campaigns</strong
    ><span style="background-color: transparent; color: rgb(17, 24, 28)">
      for Washing Machines, emphasizing long-term savings to address price
      sensitivity.&nbsp;</span
    >
  </li>
  <br />
  <li>
    <strong style="background-color: transparent; color: rgb(17, 24, 28)"
      >Furniture</strong
    ><span style="background-color: transparent; color: rgb(17, 24, 28)"
      >:</span
    >
  </li>
  <li class="ql-indent-1">
    <strong style="background-color: transparent; color: rgb(17, 24, 28)"
      >Create seasonal combos</strong
    ><span style="background-color: transparent; color: rgb(17, 24, 28)">
      featuring Dining Sets and Sofas (e.g., "Holiday Hosting Essentials") to
      attract buyers</span
    >
  </li>
</ul>
<p><br /></p>
`,
  meta: {},
};

export const item2: Item = {
  layout: Layout.Beta,
  chartType: ChartType.Pie,
  chartData: { ...pieChartData },
  keyItem: ["item 1", "item 2", "item 3", "item 4"],
  insight: `<h4><strong style="background-color: transparent; color: rgb(17, 24, 28);">Key Insights:</strong></h4><p><br></p><ul><li><strong style="background-color: transparent; color: rgb(17, 24, 28);">Smartphones</strong><span style="background-color: transparent; color: rgb(17, 24, 28);">:</span></li><li class="ql-indent-1"><span style="background-color: transparent; color: rgb(17, 24, 28);">Attracted </span><strong style="background-color: transparent; color: rgb(17, 24, 28);">800 visitors</strong><span style="background-color: transparent; color: rgb(17, 24, 28);"> but with a low conversion rate of </span><strong style="background-color: transparent; color: rgb(17, 24, 28);">18%</strong><span style="background-color: transparent; color: rgb(17, 24, 28);">, significantly below the </span><strong style="background-color: transparent; color: rgb(17, 24, 28);">regional average of 28%</strong><span style="background-color: transparent; color: rgb(17, 24, 28);">, likely due to lack of bundled offers.</span></li></ul><p><br></p><ul><li><strong style="background-color: transparent; color: rgb(17, 24, 28);">Smart TVs</strong><span style="background-color: transparent; color: rgb(17, 24, 28);">:</span></li><li class="ql-indent-1"><span style="background-color: transparent; color: rgb(17, 24, 28);">Strong conversion rate of </span><strong style="background-color: transparent; color: rgb(17, 24, 28);">25%</strong><span style="background-color: transparent; color: rgb(17, 24, 28);">, surpassing both </span><strong style="background-color: transparent; color: rgb(17, 24, 28);">nearby stores (20%)</strong><span style="background-color: transparent; color: rgb(17, 24, 28);"> and historical performance (22%), indicating high customer interest driven by recent promotions.</span></li></ul><p><br></p><ul><li><strong style="background-color: transparent; color: rgb(17, 24, 28);">Home Security Systems</strong><span style="background-color: transparent; color: rgb(17, 24, 28);">:</span></li><li class="ql-indent-1"><span style="background-color: transparent; color: rgb(17, 24, 28); font-size: 14px;">Low footfall and conversion rate (12%) compared to a </span><strong style="background-color: transparent; color: rgb(17, 24, 28); font-size: 14px;">regional average of 18%</strong><span style="background-color: transparent; color: rgb(17, 24, 28); font-size: 14px;">, suggesting lack of customer education or poor placement.</span></li></ul><p><br></p>`,
  actionable: `<ul><li><strong style="background-color: transparent; color: rgb(17, 24, 28);">Smartphones</strong><span style="background-color: transparent; color: rgb(17, 24, 28);">:</span></li><li class="ql-indent-1"><strong style="background-color: transparent; color: rgb(17, 24, 28);">Introduce accessory bundles</strong><span style="background-color: transparent; color: rgb(17, 24, 28);"> (e.g., Smartphone + Case or Charger) to increase ticket size and boost conversions.</span></li></ul><p><br></p><ul><li><strong style="background-color: transparent; color: rgb(17, 24, 28);">Smart TVs</strong><span style="background-color: transparent; color: rgb(17, 24, 28);">:</span></li><li class="ql-indent-1"><strong style="background-color: transparent; color: rgb(17, 24, 28);">Maintain visibility through prominent placement and targeted cashback campaigns</strong><span style="background-color: transparent; color: rgb(17, 24, 28);">.&nbsp;</span></li></ul><p><br></p><ul><li><strong style="background-color: transparent; color: rgb(17, 24, 28);">Home Security Systems</strong><span style="background-color: transparent; color: rgb(17, 24, 28);">:</span></li><li class="ql-indent-1"><strong style="background-color: transparent; color: rgb(17, 24, 28); font-size: 14px;">Set up interactive in-store demos</strong><span style="background-color: transparent; color: rgb(17, 24, 28); font-size: 14px;"> to educate customers on product benefits and emphasize safety &amp; position them near entrance displays to grab attention.</span></li></ul><p><br></p>`,
  meta: {},
};

export const item3: Item = {
  layout: Layout.Gamma,
  chartType: ChartType.Area,
  chartData: { ...areaChartData },
  keyItem: `<h3><strong>Underperforming Items:</strong></h3><br/><ul><li><strong>Laptops </strong>🔴&nbsp;(62.50% of target)</li></ul><p><br></p><ul><li><strong>Tablets </strong>🔴&nbsp;(60% of target)</li></ul><p><br></p><ul><li><strong>Washing Machines</strong>&nbsp;(70% of target</li></ul><p><br></p><ul><li><strong>Dishwashers </strong>🔴&nbsp;(66.70% of target)</li></ul><p><br></p><ul><li><strong>Dining Sets</strong>&nbsp;(75% of target)</li></ul><p><br></p>`,
  insight: `<h4><strong style="background-color: transparent; color: rgb(17, 24, 28);">Key Insights:</strong></h4><h4><br></h4><ul><li><strong style="background-color: transparent; color: rgb(17, 24, 28);">Juicers and Heaters</strong><span style="background-color: transparent; color: rgb(17, 24, 28);">:</span></li><li class="ql-indent-1"><span style="background-color: transparent; color: rgb(17, 24, 28);">Overstocked by </span><strong style="background-color: transparent; color: rgb(17, 24, 28);">20% more</strong><span style="background-color: transparent; color: rgb(17, 24, 28);"> than the </span><strong style="background-color: transparent; color: rgb(17, 24, 28);">regional average</strong><span style="background-color: transparent; color: rgb(17, 24, 28);">, with sales velocity trailing by </span><strong style="background-color: transparent; color: rgb(17, 24, 28);">30% compared to historical trends</strong><span style="background-color: transparent; color: rgb(17, 24, 28);">, signaling misaligned inventory planning.</span></li></ul><p><br></p><ul><li><strong style="background-color: transparent; color: rgb(17, 24, 28);">Smartphone Cases</strong><span style="background-color: transparent; color: rgb(17, 24, 28);">:</span></li><li class="ql-indent-1"><span style="background-color: transparent; color: rgb(17, 24, 28);">Strong sales velocity (</span><strong style="background-color: transparent; color: rgb(17, 24, 28);">150 units/week</strong><span style="background-color: transparent; color: rgb(17, 24, 28);">) exceeds </span><strong style="background-color: transparent; color: rgb(17, 24, 28);">nearby stores (120 units/week)</strong><span style="background-color: transparent; color: rgb(17, 24, 28);">, making them ideal for bundling with high-margin smartphones.</span></li></ul><p><span style="background-color: transparent; color: rgb(17, 24, 28);"><span class="ql-cursor">﻿</span></span></p><ul><li><strong style="background-color: transparent; color: rgb(17, 24, 28);">Electric Kettles</strong><span style="background-color: transparent; color: rgb(17, 24, 28);">:</span></li><li class="ql-indent-1"><span style="background-color: transparent; color: rgb(17, 24, 28); font-size: 14px;">Overstock levels are manageable but conversions are </span><strong style="background-color: transparent; color: rgb(17, 24, 28); font-size: 14px;">10% lower than regional benchmarks</strong><span style="background-color: transparent; color: rgb(17, 24, 28); font-size: 14px;">, indicating that better targeting or visibility is needed.</span></li></ul>`,
  actionable: `<ul><li><strong style="background-color: transparent; color: rgb(17, 24, 28);">Clear Overstock</strong><span style="background-color: transparent; color: rgb(17, 24, 28);">:</span></li><li class="ql-indent-1"><strong style="background-color: transparent; color: rgb(17, 24, 28);">Run flash sales for Juicers and Heaters</strong><span style="background-color: transparent; color: rgb(17, 24, 28);">, emphasizing themes like "Winter Must-Haves" for Heaters and "Healthy Living Essentials" for Juicers.&nbsp;</span></li></ul><p><br></p><ul><li><strong style="background-color: transparent; color: rgb(17, 24, 28);">Promote Strong Sellers</strong><span style="background-color: transparent; color: rgb(17, 24, 28);">:</span></li><li class="ql-indent-1"><strong style="background-color: transparent; color: rgb(17, 24, 28);">Bundle Smartphone Cases with smartphones or wireless earbuds</strong><span style="background-color: transparent; color: rgb(17, 24, 28);"> to increase overall basket value. This leverages strong weekly sales while cross-selling high-margin items.</span></li></ul><p><span style="background-color: transparent; color: rgb(17, 24, 28);"><span class="ql-cursor">﻿</span></span></p><ul><li><strong style="background-color: transparent; color: rgb(17, 24, 28);">Boost Slow Sellers</strong><span style="background-color: transparent; color: rgb(17, 24, 28);">:</span></li><li class="ql-indent-1"><strong style="background-color: transparent; color: rgb(17, 24, 28);">Position Electric Kettles in lifestyle ads</strong><span style="background-color: transparent; color: rgb(17, 24, 28);"> targeting families and students (e.g., "Perfect for quick morning routines"). </span></li></ul>`,
  meta: {},
};

const allowedSuggestionsItems = {
  "Which groups and categories are underperforming?": item1,
  "What products are driving higher footfall?": item2,
  "Which products should I promote to boost underperforming categories?": item3,
};

export type AllowedPrompts = keyof typeof allowedSuggestionsItems;

export const pageItem = (prompt: AllowedPrompts) => {
  return allowedSuggestionsItems[prompt];
};
