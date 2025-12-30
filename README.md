# Cancer Awareness & Support

A modern, responsive web platform dedicated to cancer awareness, support, and community engagement.

## Features

### 🌐 Website (`index.html`)
- **Landing Page** – Beautiful hero section with mission-driven messaging
- **Navigation** – Sticky navbar with smooth scrolling
- **About Section** – Mission statement with feature cards
- **Inspirational Quotes** – Real-time quotes fetched from the Quotable API
- **Contact Form** – Fully functional contact form with validation
- **Responsive Design** – Mobile-first, works on all devices

### 📊 Donation Dashboard (`dashboard.html`)
- **Key Metrics** – Total donations, donor count, average donation, goal progress
- **Interactive Charts**
  - Donation trends over 6 months (line chart)
  - Donation distribution by amount (doughnut chart)
- **Recent Donations Table** – Latest 10 donations with details
- **Campaign Progress** – Visual progress bars for multiple campaigns
- **Real-time Updates** – All data dynamically calculated from dummy dataset

## Tech Stack

- **HTML5** – Semantic markup
- **CSS3** – Modern styling with flexbox & grid
- **JavaScript (Vanilla)** – No dependencies required
- **Chart.js** – Interactive data visualization
- **Quotable API** – Real-time inspirational quotes

## File Structure

```
cancer-awareness-support/
├── index.html           # Main landing page
├── dashboard.html       # Donation tracking dashboard
├── style.css            # Landing page styles
├── dashboard.css        # Dashboard styles
├── script.js            # Landing page JavaScript
├── dashboard.js         # Dashboard JavaScript
├── .gitignore           # Git ignore file
└── README.md            # This file
```

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/ashraf8019/cancer-awareness-support.git
   ```

2. Navigate to the project directory:
   ```bash
   cd cancer-awareness-support
   ```

3. Start a local web server:
   ```bash
   # Using Python
   python3 -m http.server 8000
   
   # Or using Node.js http-server
   npx http-server
   ```

4. Open in your browser:
   - Main site: `http://localhost:8000`
   - Dashboard: `http://localhost:8000/dashboard.html`

## Features in Detail

### Real-time Quotes API
- Fetches inspirational quotes from [Quotable API](https://quotable.io/)
- Auto-loads on page load
- "Get New Quote" button for fresh inspiration
- Fallback quote if API is unavailable

### Contact Form
- Client-side validation
- Email format checking
- Success message feedback
- No backend required (can be integrated later)

### Dashboard Data
- 10 sample donations with realistic data
- 6-month trend tracking
- Donation amount distributions
- Campaign progress tracking
- All metrics automatically calculated

## Customization

### Update Dummy Data
Edit `dashboard.js` to modify:
- `donationData` array for recent donations
- `monthlyTrendData` for trend charts
- `donationRanges` for distribution data

### Change Colors
Edit CSS files to customize the purple gradient theme:
- Primary: `#667eea`
- Secondary: `#764ba2`

### Add Backend Integration
Replace the contact form submission in `script.js` to send data to your backend API.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Contributing

Feel free to fork, modify, and improve this project!

## License

Open source - free to use and modify.

## Contact

For questions or suggestions, visit our website at the landing page.

---

**Together, we make a difference in the fight against cancer.** 🎗️
