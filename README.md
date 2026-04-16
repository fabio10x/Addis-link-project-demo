# 🏙️ Addis Link

> **Your Trusted Enterprise Business Directory**

Addis Link is a professional business directory web application built for the Addis Ababa business community. It allows businesses to register their profiles (including a logo upload) and be discovered by anyone browsing the public directory.

---

## ✨ Features

- 📋 **Business Registration** — Register a business with a name, category, phone number, and logo
- 🖼️ **Logo Upload** — Business logos are uploaded to Supabase Storage and displayed on each card
- 🗂️ **Business Directory Grid** — Browse all registered businesses in a responsive card grid
- ⚡ **Real-time Refresh** — The directory automatically refreshes after a new business is registered
- 🏷️ **Category Filtering** — Businesses are organized by category (Retail, Technology, Healthcare, etc.)
- 📱 **Responsive Design** — Fully responsive layout using Tailwind CSS

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI framework |
| [Vite 8](https://vitejs.dev/) | Build tool & dev server |
| [Tailwind CSS 4](https://tailwindcss.com/) | Styling |
| [Supabase](https://supabase.com/) | Database & file storage backend |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx           # App header / branding
│   ├── RegistrationForm.jsx # Business registration form with logo upload
│   ├── BusinessGrid.jsx     # Fetches and displays all business cards
│   └── BusinessCard.jsx     # Individual business card UI
├── pages/
│   └── Home.jsx            # Main page — composes all components
├── supabaseClient.js       # Supabase client initialization
├── index.css               # Global styles
└── main.jsx                # React app entry point
```

---

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- A [Supabase](https://supabase.com/) account and project

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd addis-link
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Copy the example env file and fill in your Supabase credentials:

```bash
cp .env.example .env
```

Open `.env` and add your values:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

> 💡 You can find these values in your Supabase project under **Settings → API**.

### 4. Set Up Supabase

You need the following resources in your Supabase project:

#### Database Table — `Addis link`

Create a table called `Addis link` with these columns:

| Column | Type | Notes |
|---|---|---|
| `id` | `uuid` | Primary key, default `gen_random_uuid()` |
| `name` | `text` | Business name |
| `category` | `text` | Business category |
| `phone` | `text` | Contact phone number |
| `image_url` | `text` | Public URL of the uploaded logo |
| `created_at` | `timestamptz` | Default `now()` |

#### Storage Bucket — `business-logos`

1. Go to **Storage** in your Supabase dashboard
2. Create a new bucket called `business-logos`
3. Set the bucket to **Public** so logo images can be displayed

### 5. Run the Development Server

```bash
npm run dev
```

The app will be available at [http://localhost:5173](http://localhost:5173).

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Build the production bundle |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint to check for code issues |

---

## 🗂️ Business Categories

The following categories are supported during registration:

- Retail
- Technology
- Healthcare
- Food & Beverage
- Construction
- Finance
- Education
- Services
- Other

---

## 🤝 Contributing

1. Fork the repository
2. Create a new branch: `git checkout -b feature/your-feature-name`
3. Make your changes and commit: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

---

## 🧑‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Profile](https://linkedin.com/in/yourprofile)

---

*Built with ❤️ for the Addis Ababa business community.*
