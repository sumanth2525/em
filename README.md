# Public Data Storing Platform

A modern, responsive web application interface for managing public data profiles with a beautiful glassmorphism design.

## Features

### 🎨 Modern Design
- **Glassmorphism UI**: Beautiful frosted glass effect with backdrop blur
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Elegant transitions and hover effects
- **Professional Color Scheme**: Blue gradient theme with white and light-gray backgrounds

### 🏠 Home Page Layout
- **Navigation Bar**: Four main navigation buttons (Home, Search, History, Logout)
- **Search Section**: Centered search bar with Entity ID input
- **Clean Interface**: Minimalist design focusing on search functionality
- **Profile Results**: Appears below search when Entity ID is found

### 🔍 Search Functionality
- **Entity ID Search**: Search for profiles using Entity ID
- **Real-time Results**: Instant search results with visual feedback
- **Dynamic Profile Creation**: Creates new profile if Entity ID doesn't exist
- **Smooth Transitions**: Profile results slide down when found

### 👤 Profile Management
- **Profile List**: Left-side panel showing all profiles
- **Profile Details**: Comprehensive profile information management
- **Active Profile Selection**: Visual indication of selected profile
- **New Profile Creation**: Automatic creation for new Entity IDs

### 📝 Form Sections
All form sections are collapsible for better organization:

1. **Basic Details**
   - First Name (required)
   - Last Name (required)
   - Alias

2. **Relationships**
   - Related Entity ID dropdown
   - Relation Type selection (Father, Mother, Friend, Spouse, Sibling)
   - Add Relationship functionality

3. **Date of Birth**
   - Day dropdown (1-31)
   - Month dropdown (January-December)
   - Year dropdown (1900-current year)
   - Add DOB functionality

4. **Address**
   - Phone Number
   - Full Address textarea

5. **Country Association**
   - Country dropdown (India, USA, UK, Canada, Australia)
   - Association Type (Citizen, Headquarters, Resident, Visitor)
   - Add Country functionality

6. **Source Items**
   - URL input for social or source links
   - Add Source functionality

### 🎯 Interactive Features
- **Navigation System**: Four main navigation buttons with active states
- **Collapsible Sections**: Click to expand/collapse form sections
- **Form Validation**: Real-time validation with error messages
- **Confirmation Modal**: "Are you sure you want to submit?" popup
- **Notifications**: Toast notifications for user feedback
- **Add Buttons**: Individual add buttons for each section
- **Cancel Functionality**: Clear form with confirmation

## Technology Stack

- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with glassmorphism effects
- **JavaScript (ES6+)**: Interactive functionality and form handling
- **Font Awesome**: Icons for better UX
- **Google Fonts**: Inter font family for modern typography

## File Structure

```
EM/
├── index.html          # Main HTML structure
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript functionality
└── README.md           # Documentation
```

## Getting Started

1. **Clone or Download**: Get the project files
2. **Open in Browser**: Open `index.html` in a modern web browser
3. **Start Using**: The application is ready to use!

### Browser Requirements

- Modern web browser with ES6+ support
- CSS Grid and Flexbox support
- Backdrop-filter support (for glassmorphism effects)

## Usage Guide

### Navigation
1. **Home**: Returns to the main search interface
2. **Search**: Focuses on the search functionality
3. **History**: Shows search history (feature coming soon)
4. **Logout**: Logs out of the application

### Searching for Profiles
1. Enter an Entity ID in the search field
2. Click the "Search" button or press Enter
3. Profile results will appear below the search section
4. If no profile exists, a new profile will be created

### Adding New Profiles
1. Search for a new Entity ID
2. If no profile exists, a new profile will be automatically created
3. Fill in the required fields (First Name, Last Name)
4. Add additional information in collapsible sections
5. Click "Submit" to save

### Managing Profile Data
- **Expand/Collapse Sections**: Click on section headers
- **Add Relationships**: Select Entity ID and Relation Type, then click "Add Relationship"
- **Add Date of Birth**: Select Day, Month, Year, then click "Add DOB"
- **Add Country Association**: Select Country and Association Type, then click "Add Country"
- **Add Sources**: Enter URL and click "Add Source"

### Form Submission
1. Fill in required fields
2. Click "Submit" button
3. Confirm submission in the popup modal
4. View success notification

## Design Features

### Glassmorphism Effects
- Backdrop blur for modern glass effect
- Semi-transparent backgrounds
- Subtle borders and shadows
- Layered depth perception

### Color Scheme
- **Primary Blue**: #4f46e5 to #7c3aed gradient
- **Background**: Purple-blue gradient
- **Text**: White and dark gray
- **Accents**: Light gray and white

### Responsive Design
- **Desktop**: Full layout with side-by-side panels
- **Tablet**: Adjusted spacing and layout
- **Mobile**: Stacked layout with full-width components

## Customization

### Colors
Modify the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #4f46e5;
    --secondary-color: #7c3aed;
    --background-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Adding New Fields
1. Add HTML structure in `index.html`
2. Style the new elements in `styles.css`
3. Add JavaScript functionality in `script.js`

## Browser Support

- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to submit issues, feature requests, or pull requests to improve the application.

---

**Built with ❤️ for modern web development** 