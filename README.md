# BookIt: Experiences & Slots

A full-stack web application for booking travel experiences with real-time slot availability management.

## 🚀 Features

- **Browse Experiences**: View a list of curated travel experiences with filtering and search
- **Detailed Views**: Comprehensive experience details with images, highlights, and requirements
- **Slot Selection**: Real-time availability checking and slot booking
- **Checkout Process**: Secure booking with form validation
- **Promo Codes**: Apply discount codes (SAVE10, FLAT100, WELCOME20, SUMMER15)
- **Booking Confirmation**: Detailed confirmation page with booking reference
- **Responsive Design**: Mobile-friendly UI using TailwindCSS
- **Double-Booking Prevention**: Backend validation to prevent slot overbooking

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: TailwindCSS 4
- **HTTP Client**: Axios
- **State Management**: React Hooks

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Validation**: Express Validator
- **CORS**: Enabled for frontend communication

## 📁 Project Structure

```
e-com/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── models/
│   │   ├── Experience.js      # Experience schema
│   │   └── Booking.js         # Booking schema
│   ├── routes/
│   │   ├── experiences.js     # Experience endpoints
│   │   ├── bookings.js        # Booking endpoints
│   │   └── promo.js           # Promo code validation
│   ├── index.js               # Express server entry
│   ├── seed.js                # Database seeding script
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx               # Home page
│   │   │   ├── experiences/[id]/
│   │   │   │   └── page.tsx           # Experience details
│   │   │   ├── checkout/
│   │   │   │   └── page.tsx           # Checkout page
│   │   │   └── result/
│   │   │       └── page.tsx           # Booking result
│   │   ├── components/
│   │   │   ├── ExperienceCard.tsx     # Experience list item
│   │   │   ├── Loading.tsx            # Loading spinner
│   │   │   └── ErrorMessage.tsx       # Error display
│   │   ├── lib/
│   │   │   └── api.ts                 # API client
│   │   └── types/
│   │       └── index.ts               # TypeScript types
│   └── package.json
│
└── README.md
```

## 🔧 Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Create environment file**:
   Create a `.env` file in the backend directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/bookit
   NODE_ENV=development
   ```
   
   For MongoDB Atlas, use:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/bookit?retryWrites=true&w=majority
   ```

4. **Seed the database**:
   ```bash
   npm run seed
   ```

5. **Start the server**:
   ```bash
   npm run dev
   ```
   
   Server will run at `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Create environment file**:
   Create a `.env.local` file in the frontend directory:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```
   
   For production, update with your backend URL:
   ```env
   NEXT_PUBLIC_API_URL=https://your-backend-url.com/api
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```
   
   Application will run at `http://localhost:3000`

## 📡 API Endpoints

### Experiences

- **GET** `/api/experiences` - Get all experiences
  - Query params: `category`, `minPrice`, `maxPrice`, `search`
  
- **GET** `/api/experiences/:id` - Get experience details with slots

### Bookings

- **POST** `/api/bookings` - Create a new booking
  ```json
  {
    "experienceId": "string",
    "slotId": "string",
    "customerInfo": {
      "name": "string",
      "email": "string",
      "phone": "string"
    },
    "numberOfPeople": number,
    "promoCode": "string (optional)"
  }
  ```

### Promo Codes

- **POST** `/api/promo/validate` - Validate promo code
  ```json
  {
    "promoCode": "string",
    "amount": number
  }
  ```

## 🎫 Available Promo Codes

- **SAVE10**: 10% off
- **FLAT100**: ₹100 off
- **WELCOME20**: 20% off for new users
- **SUMMER15**: 15% summer discount

## 🌐 Deployment

### Backend Deployment (Render/Railway)

1. Create a new web service
2. Connect your GitHub repository
3. Set environment variables:
   - `MONGODB_URI`
   - `PORT` (optional, platform usually sets this)
   - `NODE_ENV=production`
4. Build command: `npm install`
5. Start command: `npm start`

### Frontend Deployment (Vercel)

1. Import your GitHub repository
2. Framework preset: Next.js
3. Set environment variable:
   - `NEXT_PUBLIC_API_URL`: Your backend URL
4. Deploy

## 🧪 Testing

### Test the booking flow:

1. **Home Page**: Browse and filter experiences
2. **Experience Details**: Select a date, time, and number of people
3. **Checkout**: Fill in customer information, optionally apply promo code
4. **Result**: View booking confirmation with reference number

### Test scenarios:

- ✅ Book an experience successfully
- ✅ Apply valid promo code
- ❌ Try invalid promo code
- ❌ Attempt to book with invalid email
- ❌ Try to book more people than available slots
- ✅ Filter experiences by category
- ✅ Search experiences by location/title

## 🎨 Design Features

- Clean, modern UI with consistent spacing
- Responsive design (mobile, tablet, desktop)
- Loading states for async operations
- Error handling with user-friendly messages
- Form validation with inline error messages
- Sold-out slot indicators
- Price calculation with promo code discounts
- Professional typography and color scheme

## 📝 Notes

- Images are sourced from Unsplash (royalty-free)
- All prices are in Indian Rupees (₹)
- Booking references are auto-generated
- Slot availability updates in real-time
- Past dates are automatically filtered out

## 🤝 Support

For issues or questions, please check:
1. Ensure MongoDB is running
2. Verify environment variables are set correctly
3. Check that both frontend and backend servers are running
4. Verify the API URL in frontend matches backend URL


