# Healthcare Dashboard

A modern, responsive healthcare dashboard built with React and Vite. This application provides a comprehensive view of patient data including diagnosis history, vital signs, lab results, and patient profiles.

## 🚀 Features

- **Patient Management**: Browse and select patients from a sidebar list
- **Diagnosis History**: Visualize blood pressure trends with interactive charts (Chart.js)
- **Vital Signs**: Monitor respiratory rate, temperature, and heart rate with color-coded cards
- **Patient Profiles**: View detailed patient information including contact details and insurance
- **Lab Results**: Access and download lab test results
- **Diagnostic List**: Track patient diagnoses with status indicators
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## 🛠️ Installation

1. Clone the repository:
   git clone <your-repository-url>
   cd healthcare-dashboard

2. Install dependencies:
   npm install

3. Start the development server:
   npm run dev

4. Open your browser and navigate to http://localhost:5173

## 🔧 Configuration

### API Setup

The application connects to a healthcare API. Update the API configuration in src/services/api.js:


const API_AUTH = {
    username: 'coalition',
    password: 'skills-test'
  },
};

## 📁 Project Structure

src/
├── components/
│   ├── Diagnosis/
│   │   ├── BloodPressureChart.jsx    # Chart.js bar graph for BP trends
│   │   ├── DiagnosticList.jsx        # Patient diagnoses table
│   │   └── VitalsCard.jsx            # Vital signs cards
│   ├── Profile/
│   │   ├── ProfileCard.jsx           # Patient profile information
│   │   └── LabResults.jsx            # Lab results list
│   ├── Sidebar/
│   │   ├── PatientsList.jsx          # Patient list sidebar
│   │   └── PatientItem.jsx           # Individual patient item
│   └── Navbar.jsx                    # Top navigation bar
├── services/
│   └── api.js                        # API service with authentication
├── App.jsx                           # Main application component
├── App.css                           # Application styles
└── main.jsx                          # Entry point

## 🎨 Technologies Used

- **React 19** - UI library
- **Vite 6** - Build tool and development server
- **Chart.js 4** - Data visualization
- **Axios** - HTTP client for API requests
- **CSS3** - Custom styling with responsive design

## 📱 Responsive Breakpoints

- **Desktop (1600px+)**: Full 3-column layout
- **Laptop (1200px)**: Reduced column widths
- **Tablet (992px)**: Single column layout
- **Mobile (768px)**: Optimized typography and spacing

## 🔐 API Authentication

The application uses Basic Authentication for API requests. Update credentials in src/services/api.js:

const api = axios.create({
  baseURL: API_BASE_URL,
  auth: {
    username: 'coalition',
    password: 'skills-test'
  },
  }
);

## 🚦 Running the Application

### Development Mode
npm run dev

### Production Build
npm run build
npm run preview

### Linting
npm run lint

## 📊 Key Components

### Blood Pressure Chart
- Displays systolic and diastolic trends over 6 months
- Interactive bar chart with tooltips
- Responsive design

### Vitals Cards
- Respiratory Rate (light blue background)
- Temperature (light peach background)
- Heart Rate (light pink background)
- Status indicators (Normal/Lower than Average)

### Patient Profile
- Profile picture with fallback
- Contact information
- Insurance details
- Emergency contacts



## 👥 Authors

- Your Name - Keyur sanglikar

## 🙏 Acknowledgments

- Coalition Technologies for the API
- Adobe XD for design specifications
- React and Vite communities

## 📞 Support

For support, email sanglikarkeyur@gmail.com or create an issue in the repository.

