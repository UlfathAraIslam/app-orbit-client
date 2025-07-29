# AppOrbit - Tech Product Showcase Platform

**Purpose:**  
AppOrbit is a MERN-stack-based platform where users can post, discover, and interact with the latest tech products. It supports role-based access for users, moderators, and admins.

**Live URL:**  
[https://apporbit.web.app](https://apporbit.web.app)

## Key Features

- **User-Friendly Product Submission:**  
  Registered users can submit tech products with images, tags, and links. Moderators review submissions before publishing.

- **Role-Based Dashboard Access:**  
  Separate dashboards for Users, Moderators (for reviewing/reported content), and Admins (for managing users).

- **Interactive Voting & Featured Section:**  
  Users can upvote products. Moderators can mark trending/featured products to highlight innovation.

## Tech Stack & Packages

- **Frontend:** React, Tailwind CSS, DaisyUI, React Router
- **Authentication:** Firebase Auth
- **State/Data Handling:** React Hook Form, Axios, React Query, Moment.js
- **Backend:** Express, MongoDB

## Future Improvements

- **Admin Pie Chart for Statistics
- **Add a pie chart to display total products (pending, accepted), reviews, and users count.

- **Full Coupon System
- **Add/edit/delete coupons with full database integration. Display in a styled carousel below Trending Products.

- **Search & Pagination
- **Add backend-based product search by tags and implement pagination (6 cards per page) on the Products page.


## Installation

```bash
npm install
npm run dev
