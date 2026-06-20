# Design Document: NutriPlan Multi-Page Enhancement

## Overview

This design transforms the NutriPlan single-page application into a modern multi-page React application with client-side routing. The enhancement adds five new dedicated pages (Recipes, Progress Tracker, Community, About, Contact) while preserving all existing functionality (AI diet generator, BMI calculator, diet tips, meal plans, blog, testimonials). The design implements React Router for seamless navigation, introduces reusable components for better code organization, adds interactive UI elements with enhanced visual design patterns, and maintains the existing Groq AI integration and Tailwind CSS styling system.

## Architecture

```mermaid
graph TD
    A[App.jsx - Router Setup] --> B[Layout Component]
    B --> C[Navbar Component]
    B --> D[Footer Component]
    B --> E[Main Content]
    
    E --> F[Home Page]
    E --> G[Recipes Page]
    E --> H[Progress Tracker Page]
    E --> I[Community Page]
    E --> J[About Page]
    E --> K[Contact Page]
    
    F --> L[Hero Section]
    F --> M[Diet Tips Grid]
    F --> N[Featured Meal Plans]
    F --> O[BMI Calculator]
    F --> P[AI Diet Generator]
    F --> Q[Blog Section]
    F --> R[Testimonials]
    F --> S[Newsletter]
    
    G --> T[Recipe Categories]
    G --> U[Recipe Cards]
    G --> V[Recipe Search]
    
    H --> W[Weight Tracker Chart]
    H --> X[Goal Progress]
    H --> Y[Meal Log]
    
    I --> Z[Forum Posts]
    I --> AA[User Comments]
    I --> AB[Community Challenges]
    
    O --> AC[Groq AI Service]
```

## Sequence Diagrams

### Main Navigation Flow

```mermaid
sequenceDiagram
    participant User
    participant Navbar
    participant Router
    participant Page
    
    User->>Navbar: Click navigation link
    Navbar->>Router: Navigate to route
    Router->>Page: Load page component
    Page->>User: Render page content
```


### AI Diet Generation Flow

```mermaid
sequenceDiagram
    participant User
    participant DietGenerator
    participant GroqAPI
    participant UI
    
    User->>DietGenerator: Submit form (age, weight, goal, preference)
    DietGenerator->>DietGenerator: Validate inputs
    DietGenerator->>GroqAPI: Request diet plan
    GroqAPI->>GroqAPI: Generate personalized plan
    GroqAPI-->>DietGenerator: Return diet plan
    DietGenerator->>UI: Display formatted plan
    UI-->>User: Show diet plan
```

### Progress Tracking Flow

```mermaid
sequenceDiagram
    participant User
    participant ProgressTracker
    participant LocalStorage
    participant Chart
    
    User->>ProgressTracker: Log weight/meal entry
    ProgressTracker->>ProgressTracker: Validate data
    ProgressTracker->>LocalStorage: Save entry
    LocalStorage-->>ProgressTracker: Confirm save
    ProgressTracker->>Chart: Update visualization
    Chart-->>User: Display updated progress
```

## Components and Interfaces

### Component 1: Router Configuration (App.jsx)

**Purpose**: Set up React Router with all application routes and layout structure

**Interface**:
```typescript
interface AppProps {}

function App(): JSX.Element
```

**Responsibilities**:
- Configure React Router with BrowserRouter
- Define all application routes
- Wrap routes with Layout component
- Handle 404 pages


### Component 2: Layout Component

**Purpose**: Provide consistent layout wrapper with navigation and footer

**Interface**:
```typescript
interface LayoutProps {
  children: React.ReactNode;
}

function Layout({ children }: LayoutProps): JSX.Element
```

**Responsibilities**:
- Render Navbar at top
- Render page content in main area
- Render Footer at bottom
- Maintain consistent spacing and structure

### Component 3: Navbar Component

**Purpose**: Provide responsive navigation with route links and mobile menu

**Interface**:
```typescript
interface NavbarProps {}

interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

function Navbar(): JSX.Element
```

**Responsibilities**:
- Display brand logo/name
- Render navigation links (Home, Recipes, Progress, Community, About, Contact)
- Implement mobile hamburger menu
- Highlight active route
- Handle smooth scrolling for anchor links on home page
- Provide CTA button


### Component 4: Footer Component

**Purpose**: Display site footer with links and social media

**Interface**:
```typescript
interface FooterProps {}

interface FooterSection {
  title: string;
  links: Array<{ label: string; href: string }>;
}

function Footer(): JSX.Element
```

**Responsibilities**:
- Display company branding
- Render footer link sections
- Show social media icons
- Display copyright notice

### Component 5: HomePage Component

**Purpose**: Main landing page with all existing sections

**Interface**:
```typescript
interface HomePageProps {}

function HomePage(): JSX.Element
```

**Responsibilities**:
- Render Hero section with CTA buttons
- Display Diet Tips Grid (6 cards)
- Show Featured Meal Plans (3 cards)
- Embed BMI Calculator tool
- Include AI-Powered Diet Generator
- Present Blog/Articles section (3 cards)
- Show Testimonials (3 cards)
- Display Newsletter signup
- Preserve all existing functionality from current App.jsx


### Component 6: RecipesPage Component

**Purpose**: Display searchable recipe collection with categories and filters

**Interface**:
```typescript
interface Recipe {
  id: string;
  title: string;
  category: string;
  image: string;
  cookTime: number;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  calories: number;
  tags: string[];
  ingredients: string[];
  instructions: string[];
  dietType: 'veg' | 'nonveg' | 'vegan';
}

interface RecipesPageProps {}

function RecipesPage(): JSX.Element
```

**Responsibilities**:
- Display recipe category filters (Breakfast, Lunch, Dinner, Snacks, Desserts)
- Implement search functionality
- Show recipe cards in grid layout
- Filter by diet type (Vegetarian, Non-Vegetarian, Vegan)
- Display recipe details in modal/overlay
- Show cooking time, calories, difficulty
- Provide "Save to Favorites" button

### Component 7: ProgressTrackerPage Component

**Purpose**: Track weight, measurements, and meal logs with visual charts

**Interface**:
```typescript
interface WeightEntry {
  date: string;
  weight: number;
  bmi?: number;
}

interface MealEntry {
  date: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  description: string;
  calories: number;
}

interface Goal {
  targetWeight: number;
  targetDate: string;
  currentWeight: number;
  startWeight: number;
}

interface ProgressTrackerPageProps {}

function ProgressTrackerPage(): JSX.Element
```



**Responsibilities**:
- Display weight tracking chart (line/area graph)
- Show progress statistics (current, start, target, change)
- Allow manual weight entry with date picker
- Display meal log calendar
- Add meal entry form
- Calculate total daily calories
- Show goal progress percentage
- Persist data in localStorage
- Export data as CSV

### Component 8: CommunityPage Component

**Purpose**: Social community features with posts, challenges, and user interaction

**Interface**:
```typescript
interface Post {
  id: string;
  author: string;
  avatar: string;
  timestamp: string;
  content: string;
  likes: number;
  comments: Comment[];
  tags: string[];
}

interface Comment {
  id: string;
  author: string;
  timestamp: string;
  content: string;
}

interface Challenge {
  id: string;
  title: string;
  description: string;
  participants: number;
  duration: string;
  status: 'active' | 'upcoming' | 'completed';
}

interface CommunityPageProps {}

function CommunityPage(): JSX.Element
```

**Responsibilities**:
- Display community feed with posts
- Show active challenges
- Render success stories section
- Allow post creation (text input)
- Enable comments on posts
- Show like/reaction buttons
- Filter posts by tags
- Display leaderboard for challenges


### Component 9: AboutPage Component

**Purpose**: Showcase company mission, team, and values

**Interface**:
```typescript
interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  social: {
    linkedin?: string;
    twitter?: string;
  };
}

interface AboutPageProps {}

function AboutPage(): JSX.Element
```

**Responsibilities**:
- Display hero section with mission statement
- Show company story and values
- Present team member cards
- Include statistics/achievements
- Display timeline of milestones
- Show certifications/partnerships

### Component 10: ContactPage Component

**Purpose**: Provide contact form and support information

**Interface**:
```typescript
interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface ContactInfo {
  email: string;
  phone?: string;
  address?: string;
  hours?: string;
}

interface ContactPageProps {}

function ContactPage(): JSX.Element
```

**Responsibilities**:
- Display contact form with validation
- Show contact information cards
- Display FAQ section
- Provide social media links
- Show office location map (optional)
- Handle form submission
- Display success/error messages



## Data Models

### Recipe Model

```typescript
interface Recipe {
  id: string;              // Unique identifier
  title: string;           // Recipe name
  category: string;        // Breakfast, Lunch, Dinner, Snacks, Desserts
  image: string;           // Image URL
  cookTime: number;        // Cooking time in minutes
  servings: number;        // Number of servings
  difficulty: 'Easy' | 'Medium' | 'Hard';
  calories: number;        // Total calories
  tags: string[];          // Keywords for filtering
  ingredients: string[];   // List of ingredients
  instructions: string[];  // Step-by-step instructions
  dietType: 'veg' | 'nonveg' | 'vegan';
}
```

**Validation Rules**:
- `id` must be unique and non-empty
- `title` must be 3-100 characters
- `cookTime` must be positive integer
- `servings` must be positive integer
- `calories` must be non-negative
- `ingredients` and `instructions` must have at least 1 item

### Weight Entry Model

```typescript
interface WeightEntry {
  date: string;      // ISO date string (YYYY-MM-DD)
  weight: number;    // Weight in kg
  bmi?: number;      // Calculated BMI (optional)
}
```

**Validation Rules**:
- `date` must be valid ISO date format
- `weight` must be between 20-300 kg
- `bmi` is auto-calculated if provided


### Meal Entry Model

```typescript
interface MealEntry {
  date: string;           // ISO date string
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  description: string;    // Meal description
  calories: number;       // Estimated calories
}
```

**Validation Rules**:
- `date` must be valid ISO date
- `mealType` must be one of allowed values
- `description` must be 1-200 characters
- `calories` must be non-negative

### Post Model

```typescript
interface Post {
  id: string;
  author: string;         // Author name
  avatar: string;         // Avatar URL
  timestamp: string;      // ISO timestamp
  content: string;        // Post content
  likes: number;          // Like count
  comments: Comment[];    // Array of comments
  tags: string[];         // Post tags
}

interface Comment {
  id: string;
  author: string;
  timestamp: string;
  content: string;
}
```

**Validation Rules**:
- `content` must be 1-1000 characters
- `likes` must be non-negative
- `timestamp` must be valid ISO timestamp
- Comment `content` must be 1-500 characters


### Contact Form Model

```typescript
interface ContactForm {
  name: string;       // Full name
  email: string;      // Email address
  subject: string;    // Subject line
  message: string;    // Message content
}
```

**Validation Rules**:
- `name` must be 2-50 characters
- `email` must be valid email format
- `subject` must be 3-100 characters
- `message` must be 10-1000 characters

## Algorithmic Pseudocode

### Main Routing Algorithm

```typescript
function App(): JSX.Element {
  // PRECONDITION: React Router DOM library is installed
  // POSTCONDITION: Returns JSX with configured router
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="recipes" element={<RecipesPage />} />
          <Route path="progress" element={<ProgressTrackerPage />} />
          <Route path="community" element={<CommunityPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
```

**Preconditions**:
- `react-router-dom` package is installed
- All page components are imported
- Layout component exists

**Postconditions**:
- Returns valid JSX element
- All routes are accessible
- 404 page handles unknown routes
- Layout wraps all pages



### Navigation Algorithm

```typescript
function Navbar(): JSX.Element {
  // PRECONDITION: React Router is configured in parent
  // POSTCONDITION: Returns responsive navbar with active route highlighting
  
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Recipes', href: '/recipes' },
    { label: 'Progress', href: '/progress' },
    { label: 'Community', href: '/community' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' }
  ];
  
  // LOOP INVARIANT: All links in navLinks array are rendered
  const renderedLinks = navLinks.map(link => {
    const isActive = location.pathname === link.href;
    return (
      <Link 
        key={link.href}
        to={link.href}
        className={isActive ? 'active-link' : 'inactive-link'}
      >
        {link.label}
      </Link>
    );
  });
  
  return (
    <nav className="navbar">
      <Logo />
      <DesktopMenu links={renderedLinks} />
      <MobileMenuButton onClick={() => setMobileMenuOpen(!mobileMenuOpen)} />
      <MobileMenu isOpen={mobileMenuOpen} links={renderedLinks} />
    </nav>
  );
}
```

**Preconditions**:
- `useLocation` hook is available from React Router
- `Link` component is imported
- `navLinks` array contains valid route objects

**Postconditions**:
- Returns navbar JSX element
- Active route is highlighted
- Mobile menu toggle works
- All links are clickable and navigate correctly

**Loop Invariants**:
- Each iteration processes one navLink
- All processed links maintain proper `key` props
- Active state is correctly calculated for each link



### Recipe Search and Filter Algorithm

```typescript
function RecipesPage(): JSX.Element {
  // PRECONDITION: Recipe data is available
  // POSTCONDITION: Returns filtered and searchable recipe grid
  
  const [recipes, setRecipes] = useState<Recipe[]>(INITIAL_RECIPES);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDietType, setSelectedDietType] = useState('All');
  
  // Filter algorithm
  const filteredRecipes = useMemo(() => {
    // PRECONDITION: recipes array is defined
    // POSTCONDITION: Returns filtered array matching all criteria
    
    let filtered = recipes;
    
    // Apply search filter
    if (searchTerm.trim() !== '') {
      filtered = filtered.filter(recipe => 
        recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recipe.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    // Apply category filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(recipe => recipe.category === selectedCategory);
    }
    
    // Apply diet type filter
    if (selectedDietType !== 'All') {
      filtered = filtered.filter(recipe => recipe.dietType === selectedDietType);
    }
    
    return filtered;
  }, [recipes, searchTerm, selectedCategory, selectedDietType]);
  
  return (
    <div className="recipes-page">
      <SearchBar value={searchTerm} onChange={setSearchTerm} />
      <CategoryFilter selected={selectedCategory} onChange={setSelectedCategory} />
      <DietTypeFilter selected={selectedDietType} onChange={setSelectedDietType} />
      <RecipeGrid recipes={filteredRecipes} />
    </div>
  );
}
```

**Preconditions**:
- `recipes` state is initialized with valid Recipe array
- Filter values are valid strings
- All filter components are defined

**Postconditions**:
- Returns JSX with filtered recipe grid
- `filteredRecipes` contains only recipes matching all active filters
- UI updates when filters change
- Empty state is handled when no recipes match

**Loop Invariants** (within filter operations):
- Each filter pass maintains valid Recipe objects
- Filter order doesn't affect final result
- Original recipes array remains unmodified



### Weight Tracking Algorithm

```typescript
function ProgressTrackerPage(): JSX.Element {
  // PRECONDITION: localStorage is available
  // POSTCONDITION: Returns page with weight chart and entry form
  
  const [weightEntries, setWeightEntries] = useState<WeightEntry[]>(() => {
    const stored = localStorage.getItem('weightEntries');
    return stored ? JSON.parse(stored) : [];
  });
  
  function addWeightEntry(date: string, weight: number): void {
    // PRECONDITION: date is valid ISO string, weight is 20-300
    // POSTCONDITION: Entry is added and persisted to localStorage
    
    // Validate inputs
    if (weight < 20 || weight > 300) {
      throw new Error('Weight must be between 20-300 kg');
    }
    
    const bmi = calculateBMI(170, weight); // Assuming height from user profile
    const newEntry: WeightEntry = {
      date,
      weight,
      bmi: bmi?.bmi
    };
    
    // Add to entries (sorted by date)
    const updatedEntries = [...weightEntries, newEntry].sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );
    
    setWeightEntries(updatedEntries);
    localStorage.setItem('weightEntries', JSON.stringify(updatedEntries));
  }
  
  return (
    <div className="progress-tracker">
      <WeightChart data={weightEntries} />
      <WeightEntryForm onSubmit={addWeightEntry} />
      <StatisticsCards entries={weightEntries} />
    </div>
  );
}
```

**Preconditions**:
- `localStorage` API is available in browser
- `calculateBMI` function is defined
- Weight value is between 20-300 kg
- Date is valid ISO string

**Postconditions**:
- Weight entry is added to state array
- Entries are sorted chronologically
- Data persists in localStorage
- Chart updates to reflect new entry
- Invalid inputs throw errors

**Loop Invariants**:
- Weight entries array always sorted by date
- All entries have valid date and weight values
- localStorage always in sync with state



### Form Validation Algorithm

```typescript
function validateContactForm(form: ContactForm): { isValid: boolean; errors: Record<string, string> } {
  // PRECONDITION: form object contains all required fields
  // POSTCONDITION: Returns validation result with errors object
  
  const errors: Record<string, string> = {};
  
  // Validate name
  if (form.name.trim().length < 2 || form.name.trim().length > 50) {
    errors.name = 'Name must be 2-50 characters';
  }
  
  // Validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(form.email)) {
    errors.email = 'Invalid email format';
  }
  
  // Validate subject
  if (form.subject.trim().length < 3 || form.subject.trim().length > 100) {
    errors.subject = 'Subject must be 3-100 characters';
  }
  
  // Validate message
  if (form.message.trim().length < 10 || form.message.trim().length > 1000) {
    errors.message = 'Message must be 10-1000 characters';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}
```

**Preconditions**:
- `form` parameter contains name, email, subject, message fields
- All fields are strings
- Email regex pattern is valid

**Postconditions**:
- Returns object with `isValid` boolean
- Returns `errors` object with field-specific error messages
- `isValid` is true if and only if errors object is empty
- Each validation rule is checked independently

**Loop Invariants**:
- Each validation check adds at most one error per field
- Validation order doesn't affect final result
- Original form object remains unmodified



## Key Functions with Formal Specifications

### Function 1: Route Configuration

```typescript
function setupRoutes(): JSX.Element
```

**Preconditions:**
- React Router DOM is installed and imported
- All page components exist and are imported
- BrowserRouter is available

**Postconditions:**
- Returns valid Router configuration
- All routes are accessible via their paths
- Layout component wraps all page routes
- 404 route catches undefined paths

**Loop Invariants:** N/A

---

### Function 2: Navigation Link Rendering

```typescript
function renderNavLinks(links: NavLink[], currentPath: string): JSX.Element[]
```

**Preconditions:**
- `links` is a non-empty array of NavLink objects
- `currentPath` is a valid URL path string
- Each NavLink has `label` and `href` properties

**Postconditions:**
- Returns array of Link JSX elements
- Each link has unique `key` prop
- Active link has distinct styling class
- All links are clickable and navigate to correct routes

**Loop Invariants:**
- For each iteration, one NavLink is converted to one Link element
- All processed links maintain valid structure
- Active state calculation is consistent



### Function 3: Recipe Filtering

```typescript
function filterRecipes(
  recipes: Recipe[], 
  searchTerm: string, 
  category: string, 
  dietType: string
): Recipe[]
```

**Preconditions:**
- `recipes` is a valid array (may be empty)
- `searchTerm`, `category`, `dietType` are strings
- Each Recipe object has required properties

**Postconditions:**
- Returns filtered array of Recipe objects
- If all filters are 'All'/'', returns original array
- Result contains only recipes matching ALL active filters
- Original recipes array is not mutated
- Empty array returned if no matches

**Loop Invariants:**
- Each filter pass maintains valid Recipe structure
- Filtering is accumulative (AND logic)
- Order of filter application doesn't change result

---

### Function 4: Weight Entry Storage

```typescript
function saveWeightEntry(entry: WeightEntry, existingEntries: WeightEntry[]): WeightEntry[]
```

**Preconditions:**
- `entry` is a valid WeightEntry with date and weight
- `entry.weight` is between 20-300 kg
- `entry.date` is valid ISO date string
- `existingEntries` is an array (may be empty)

**Postconditions:**
- Returns new array with entry added
- Array is sorted by date (oldest first)
- Entry is persisted to localStorage
- Original existingEntries array is not mutated
- BMI is calculated if missing

**Loop Invariants:**
- All entries maintain chronological order
- Each entry has valid date and weight
- No duplicate dates exist



### Function 5: Form Validation

```typescript
function validateForm<T extends Record<string, any>>(
  formData: T, 
  rules: ValidationRules<T>
): ValidationResult
```

**Preconditions:**
- `formData` is an object with string keys
- `rules` object contains validation functions for each field
- Each validation function returns string (error) or null (valid)

**Postconditions:**
- Returns ValidationResult with isValid boolean and errors object
- `isValid` is true if and only if all validations pass
- `errors` contains field names as keys and error messages as values
- Only failed validations appear in errors object

**Loop Invariants:**
- Each validation rule is executed exactly once per field
- Validation failures are accumulated in errors object
- formData object is never mutated

## Example Usage

### Example 1: Basic Routing Setup

```typescript
// App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import RecipesPage from './pages/RecipesPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="recipes" element={<RecipesPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
```



### Example 2: Navigation with Active Links

```typescript
// Navbar.jsx
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();
  
  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Recipes', href: '/recipes' },
    { label: 'Progress', href: '/progress' }
  ];
  
  return (
    <nav>
      {navLinks.map(link => (
        <Link
          key={link.href}
          to={link.href}
          className={location.pathname === link.href ? 'active' : ''}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
```

### Example 3: Recipe Filtering

```typescript
// RecipesPage.jsx
const [searchTerm, setSearchTerm] = useState('');
const [category, setCategory] = useState('All');

const filteredRecipes = recipes.filter(recipe => {
  const matchesSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase());
  const matchesCategory = category === 'All' || recipe.category === category;
  return matchesSearch && matchesCategory;
});
```

### Example 4: Weight Entry with Validation

```typescript
// ProgressTrackerPage.jsx
function handleAddWeight(weight: number) {
  if (weight < 20 || weight > 300) {
    setError('Weight must be between 20-300 kg');
    return;
  }
  
  const newEntry = {
    date: new Date().toISOString().split('T')[0],
    weight,
    bmi: calculateBMI(userHeight, weight)?.bmi
  };
  
  const updated = [...weightEntries, newEntry].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  
  setWeightEntries(updated);
  localStorage.setItem('weightEntries', JSON.stringify(updated));
}
```



### Example 5: Contact Form Submission

```typescript
// ContactPage.jsx
async function handleSubmit(e: FormEvent) {
  e.preventDefault();
  
  const validation = validateContactForm(formData);
  
  if (!validation.isValid) {
    setErrors(validation.errors);
    return;
  }
  
  setSubmitting(true);
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSuccess(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  } catch (err) {
    setErrors({ submit: 'Failed to send message' });
  } finally {
    setSubmitting(false);
  }
}
```

## Correctness Properties

### Universal Quantification Properties

**Property 1: Route Accessibility**
```
∀ route ∈ definedRoutes: 
  navigate(route.path) ⟹ render(route.component)
```
*For every defined route in the application, navigating to that route's path results in rendering the associated component.*

**Property 2: Navigation Link Consistency**
```
∀ link ∈ navigationLinks: 
  currentPath = link.href ⟹ hasActiveStyle(link)
```
*For every navigation link, if the current path matches the link's href, then that link has active styling.*

**Property 3: Recipe Filter Correctness**
```
∀ recipe ∈ filteredRecipes, filters ∈ activeFilters:
  matches(recipe, filters) = true
```
*For every recipe in the filtered results, that recipe matches all active filter criteria.*

**Property 4: Weight Entry Ordering**
```
∀ i, j ∈ weightEntries where i < j:
  weightEntries[i].date ≤ weightEntries[j].date
```
*For any two weight entries at indices i and j where i comes before j, the date of entry i is less than or equal to the date of entry j (chronological ordering).*



**Property 5: Form Validation Completeness**
```
∀ field ∈ requiredFields:
  validateField(field) = valid ⟺ isValid(form) = true
```
*A form is valid if and only if all required fields pass validation.*

**Property 6: Data Persistence**
```
∀ entry ∈ savedEntries:
  save(entry, localStorage) ⟹ retrieve(localStorage) contains entry
```
*For every entry saved to localStorage, subsequent retrieval will include that entry.*

**Property 7: Mobile Menu Accessibility**
```
∀ link ∈ desktopNavigation:
  ∃ corresponding link ∈ mobileNavigation
```
*For every link in desktop navigation, there exists a corresponding link in mobile navigation.*

**Property 8: Error Handling**
```
∀ operation ∈ userOperations:
  failure(operation) ⟹ displayError(operation.errorMessage)
```
*For every user operation that fails, an appropriate error message is displayed.*

## Error Handling

### Error Scenario 1: Navigation to Invalid Route

**Condition**: User navigates to undefined route (e.g., `/invalid-path`)
**Response**: Router renders NotFoundPage component with 404 message and link back to home
**Recovery**: User clicks "Go Home" button or uses navigation menu to return to valid routes

### Error Scenario 2: Form Validation Failure

**Condition**: User submits form with invalid data (e.g., empty required fields, invalid email format)
**Response**: Form displays field-specific error messages below inputs; submission is blocked
**Recovery**: User corrects invalid fields based on error messages; resubmits form



### Error Scenario 3: localStorage Quota Exceeded

**Condition**: User has saved too much data (weight entries, meal logs) exceeding localStorage limit (~5-10MB)
**Response**: Display warning message: "Storage limit reached. Please export and clear old data."
**Recovery**: User exports data as CSV; clears old entries; continues tracking

### Error Scenario 4: API Request Failure (Groq AI)

**Condition**: Groq API request fails due to network error, invalid API key, or rate limit
**Response**: Display error message: "Failed to generate diet plan. Please check your connection and try again."
**Recovery**: User checks API key configuration; retries request after delay; uses cached plans

### Error Scenario 5: Invalid Weight Entry

**Condition**: User enters weight outside valid range (< 20 kg or > 300 kg)
**Response**: Display validation error: "Weight must be between 20-300 kg"
**Recovery**: User enters valid weight value; form accepts and saves entry

### Error Scenario 6: Mobile Menu Toggle Failure

**Condition**: Mobile menu doesn't open due to state management issue
**Response**: Fallback to always-visible navigation or horizontal scroll menu
**Recovery**: User can still access all navigation links via alternative layout

## Testing Strategy

### Unit Testing Approach

**Focus Areas**:
- Component rendering and props handling
- Form validation functions
- Data transformation utilities
- Route configuration

**Key Test Cases**:
1. Navbar renders all navigation links correctly
2. Form validation returns correct errors for invalid inputs
3. Recipe filter function returns correct filtered results
4. Weight entry sorting maintains chronological order
5. BMI calculation produces accurate results

**Coverage Goals**: 80%+ code coverage for utility functions and validation logic



### Property-Based Testing Approach

**Property Test Library**: fast-check (for TypeScript/JavaScript)

**Properties to Test**:

1. **Recipe Filtering Idempotence**
   - Property: Filtering twice with same criteria produces same result
   - Generator: Array of recipes, random filter criteria
   - Assertion: `filter(filter(recipes, criteria)) === filter(recipes, criteria)`

2. **Weight Entry Ordering**
   - Property: Any sequence of weight entries, when sorted, maintains chronological order
   - Generator: Array of random WeightEntry objects with various dates
   - Assertion: `∀ i < j: sorted[i].date ≤ sorted[j].date`

3. **Form Validation Consistency**
   - Property: Valid form data always passes validation; invalid always fails
   - Generator: Random ContactForm objects (both valid and invalid)
   - Assertion: `validateForm(validData).isValid === true` and `validateForm(invalidData).isValid === false`

4. **Navigation State Preservation**
   - Property: Navigating between routes preserves application state
   - Generator: Random sequence of route navigations
   - Assertion: localStorage data remains intact after navigation

### Integration Testing Approach

**Focus Areas**:
- End-to-end user flows (navigation, form submission, data entry)
- Router integration with components
- localStorage persistence across sessions
- API integration with Groq service

**Key Test Scenarios**:
1. User navigates from Home → Recipes → Progress and back
2. User submits contact form and sees success message
3. User adds weight entry and sees updated chart
4. User generates diet plan and receives AI response
5. User filters recipes and sees correct results



## Performance Considerations

### Optimization Strategies

1. **Route-Based Code Splitting**
   - Use React.lazy() and Suspense for lazy loading page components
   - Reduces initial bundle size
   - Improves First Contentful Paint (FCP) time

2. **Memoization of Filtered Data**
   - Use useMemo for expensive filtering operations (recipes, weight entries)
   - Prevents unnecessary recalculations on re-renders
   - Improves UI responsiveness

3. **Virtual Scrolling for Large Lists**
   - Implement virtual scrolling for recipe grid if > 100 items
   - Render only visible items in viewport
   - Reduces DOM node count

4. **Image Optimization**
   - Use responsive images with srcset
   - Lazy load images below the fold
   - Implement placeholder skeletons during load

5. **localStorage Caching**
   - Cache frequently accessed data (recipes, user preferences)
   - Reduce computation on repeated page visits
   - Clear cache on data updates

### Performance Metrics

- **Target Load Time**: < 2 seconds for initial page load
- **Target Navigation Time**: < 200ms for client-side route changes
- **Target Interaction**: < 100ms for button clicks and form inputs



## Security Considerations

### Data Protection

1. **API Key Security**
   - Store Groq API key in environment variables (.env)
   - Never commit .env to version control
   - Use VITE_* prefix for Vite to expose to client safely
   - Consider backend proxy for production to hide API key

2. **Input Sanitization**
   - Sanitize all user inputs (form fields, search terms)
   - Prevent XSS attacks by escaping HTML in user-generated content
   - Use React's built-in escaping for text content

3. **localStorage Security**
   - Store only non-sensitive data in localStorage
   - Avoid storing authentication tokens or personal health data
   - Implement data expiration for stale entries

4. **Form Validation**
   - Implement client-side validation for UX
   - Always validate on server-side when backend is added
   - Use allowlist validation for email, phone formats

5. **HTTPS Enforcement**
   - Serve application over HTTPS in production
   - Ensure all external API calls use HTTPS
   - Implement Content Security Policy (CSP) headers

### Privacy Considerations

- All user data (weight, meals) stored locally in browser
- No data transmitted to servers except AI generation requests
- Clear data retention policy in About/Privacy page
- Provide data export and deletion options



## Dependencies

### Required New Dependencies

1. **react-router-dom** (v6+)
   - Purpose: Client-side routing for multi-page navigation
   - Features: BrowserRouter, Routes, Route, Link, useLocation, useNavigate
   - Installation: `npm install react-router-dom`

### Optional Dependencies

2. **recharts** or **chart.js**
   - Purpose: Weight tracking charts and progress visualization
   - Installation: `npm install recharts` or `npm install chart.js react-chartjs-2`

3. **react-icons**
   - Purpose: Consistent icon set for UI elements
   - Installation: `npm install react-icons`

4. **date-fns**
   - Purpose: Date formatting and manipulation
   - Installation: `npm install date-fns`

5. **framer-motion**
   - Purpose: Smooth page transitions and animations
   - Installation: `npm install framer-motion`

### Existing Dependencies (Preserved)

- **react** (v19.2.6) - Core framework
- **react-dom** (v19.2.6) - DOM rendering
- **groq-sdk** (v1.2.1) - AI diet generation
- **vite** (v8.0.12) - Build tool
- **tailwindcss** - Styling (inferred from className usage)

### Development Dependencies

- **@testing-library/react** - Component testing
- **vitest** - Unit and integration testing
- **fast-check** - Property-based testing
- **eslint** - Code linting (already present)

